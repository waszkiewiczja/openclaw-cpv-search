import { normalizeCode, normalizeText } from "./normalize.js";
import type { CpvEntry, SearchMatch } from "./types.js";

export function searchEntries(
  entries: CpvEntry[],
  query: string,
  limit: number,
): SearchMatch[] {
  const normalizedTextQuery = normalizeText(query);
  const normalizedCodeQuery = normalizeCode(query);

  if (!normalizedTextQuery && !normalizedCodeQuery) {
    return [];
  }

  const tokens = normalizedTextQuery.split(" ").filter(Boolean);

  return entries
    .map((entry) => ({
      code: entry.code,
      text: entry.text,
      score: computeScore(
        entry,
        normalizedTextQuery,
        normalizedCodeQuery,
        tokens,
      ),
    }))
    .filter((entry) => entry.score > 0)
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return left.code.localeCompare(right.code, "pl");
    })
    .slice(0, limit);
}

function computeScore(
  entry: CpvEntry,
  normalizedTextQuery: string,
  normalizedCodeQuery: string,
  tokens: string[],
): number {
  let score = 0;

  if (normalizedCodeQuery) {
    if (entry.normalizedCode === normalizedCodeQuery) {
      score += 1200;
    } else if (entry.normalizedCode.startsWith(normalizedCodeQuery)) {
      score += 800;
    } else if (entry.normalizedCode.includes(normalizedCodeQuery)) {
      score += 300;
    }
  }

  if (normalizedTextQuery) {
    if (entry.normalizedText === normalizedTextQuery) {
      score += 900;
    } else if (entry.normalizedText.startsWith(normalizedTextQuery)) {
      score += 550;
    } else if (entry.normalizedText.includes(normalizedTextQuery)) {
      score += 240;
    }
  }

  if (tokens.length > 0) {
    const matchedTokens = tokens.filter((token) =>
      entry.normalizedSearch.includes(token),
    );

    if (matchedTokens.length === tokens.length) {
      score += 140 + matchedTokens.length * 20;
    } else if (matchedTokens.length > 0) {
      score += matchedTokens.length * 12;
    }
  }

  return score;
}
