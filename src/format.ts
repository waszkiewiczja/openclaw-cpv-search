import type { SearchMatch, SearchResultPayload } from "./types.js";

export function buildSearchPayload(
  query: string,
  matches: SearchMatch[],
): SearchResultPayload {
  return {
    query,
    returned: matches.length,
    matches,
  };
}

export function formatPayloadAsText(payload: SearchResultPayload): string {
  if (payload.matches.length === 0) {
    return `No CPV matches found for: ${payload.query}`;
  }

  const lines = [
    `CPV matches for: ${payload.query}`,
    `Returned: ${payload.returned}`,
    "",
    ...payload.matches.map(formatMatch),
  ];

  return lines.join("\n");
}

function formatMatch(match: SearchMatch, index: number): string {
  return `${index + 1}. ${match.code} - ${match.text}`;
}
