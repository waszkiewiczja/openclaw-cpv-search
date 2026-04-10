export interface RawCpvItem {
  CODE: string;
  TEXT: string;
}

export interface RawCpvDataset {
  CPV_CODE: {
    CPV: RawCpvItem[];
  };
}

export interface CpvEntry {
  code: string;
  text: string;
  normalizedCode: string;
  normalizedText: string;
  normalizedSearch: string;
}

export interface SearchMatch {
  code: string;
  text: string;
  score: number;
}

export interface SearchResultPayload {
  query: string;
  returned: number;
  matches: SearchMatch[];
}

export interface PluginConfig {
  defaultLimit: number;
  maxLimit: number;
}

export interface SearchCpvParams {
  query: string;
  limit?: number;
}
