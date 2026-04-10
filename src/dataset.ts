import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { normalizeCode, normalizeText } from "./normalize.js";
import type { CpvEntry, RawCpvDataset } from "./types.js";

let entriesPromise: Promise<CpvEntry[]> | null = null;

export function loadCpvEntries(): Promise<CpvEntry[]> {
  if (!entriesPromise) {
    entriesPromise = readDatasetFile()
      .then((raw) => raw.CPV_CODE.CPV.map(toCpvEntry))
      .catch((error) => {
        entriesPromise = null;
        throw error;
      });
  }

  return entriesPromise;
}

async function readDatasetFile(): Promise<RawCpvDataset> {
  const datasetPath = fileURLToPath(new URL("../cpv.json", import.meta.url));
  const source = await readFile(datasetPath, "utf8");
  return JSON.parse(source) as RawCpvDataset;
}

function toCpvEntry(entry: RawCpvDataset["CPV_CODE"]["CPV"][number]): CpvEntry {
  const text = entry.TEXT.replace(/\u00a0/g, " ").trim();
  const code = entry.CODE.trim();

  return {
    code,
    text,
    normalizedCode: normalizeCode(code),
    normalizedText: normalizeText(text),
    normalizedSearch: `${normalizeCode(code)} ${normalizeText(text)}`.trim(),
  };
}
