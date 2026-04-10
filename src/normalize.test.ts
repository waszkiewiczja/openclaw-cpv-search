import { normalizeCode, normalizeText } from "./normalize.js";

describe("normalize", () => {
  it("removes Polish diacritics and extra whitespace", () => {
    expect(normalizeText("  Usługi\u00a0sprzątania  ")).toBe(
      "uslugi sprzatania",
    );
  });

  it("normalizes code to digits only", () => {
    expect(normalizeCode("90910000-9")).toBe("909100009");
  });
});
