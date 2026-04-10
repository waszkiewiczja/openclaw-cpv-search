import { searchEntries } from "./search.js";
import type { CpvEntry } from "./types.js";

const entries: CpvEntry[] = [
  {
    code: "90910000-9",
    text: "Uslugi sprzatania",
    normalizedCode: "909100009",
    normalizedText: "uslugi sprzatania",
    normalizedSearch: "909100009 uslugi sprzatania",
  },
  {
    code: "90911200-8",
    text: "Uslugi sprzatania budynkow",
    normalizedCode: "909112008",
    normalizedText: "uslugi sprzatania budynkow",
    normalizedSearch: "909112008 uslugi sprzatania budynkow",
  },
  {
    code: "30213100-6",
    text: "Komputery przenosne",
    normalizedCode: "302131006",
    normalizedText: "komputery przenosne",
    normalizedSearch: "302131006 komputery przenosne",
  },
];

describe("searchEntries", () => {
  it("ranks exact code match first", () => {
    const results = searchEntries(entries, "90910000-9", 5);
    expect(results[0]?.code).toBe("90910000-9");
  });

  it("finds matches by normalized text", () => {
    const results = searchEntries(entries, "sprzątania", 5);
    expect(results.map((entry) => entry.code)).toEqual([
      "90910000-9",
      "90911200-8",
    ]);
  });

  it("applies result limit", () => {
    const results = searchEntries(entries, "uslugi", 1);
    expect(results).toHaveLength(1);
  });
});
