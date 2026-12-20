import { describe, expect, it } from "vitest";
import { citedSources } from "../../lib/rag/citations";

const chunks = [
  { source: "02-authentication.md", similarity: 0.71 },
  { source: "03-endpoints.md", similarity: 0.64 },
  { source: "04-rate-limits.md", similarity: 0.52 },
  { source: "05-errors.md", similarity: 0.5 },
];

describe("citedSources", () => {
  it("keeps only the excerpts the answer cites, with their original numbers", () => {
    expect(citedSources("Use a bearer token [1]. Keys can be revoked [4].", chunks)).toEqual([
      { n: 1, source: "02-authentication.md", similarity: 0.71 },
      { n: 4, source: "05-errors.md", similarity: 0.5 },
    ]);
  });

  it("reads grouped markers like [1, 3]", () => {
    expect(citedSources("See both [1, 3].", chunks).map((s) => s.n)).toEqual([1, 3]);
  });

  it("returns no sources when the answer cites nothing", () => {
    expect(citedSources("That has nothing to do with the Acme Tasks API.", chunks)).toEqual([]);
  });

  it("ignores numbers that match no excerpt", () => {
    expect(citedSources("Out of range [9].", chunks)).toEqual([]);
  });
});
