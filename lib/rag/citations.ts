export interface CitedSource {
  /** The excerpt's number in the prompt, which is what the answer's [n] markers refer to. */
  n: number;
  source: string;
  similarity: number;
}

// Gemini is asked to cite the excerpts it used with [n] markers. Only those
// excerpts are shown as sources, so an answer that uses none of them (an
// out-of-scope question) lists no sources instead of the four nearest but
// unrelated chunks. Handles [2] as well as [1, 3].
export function citedSources(
  answer: string,
  chunks: { source: string; similarity: number }[]
): CitedSource[] {
  const cited = new Set<number>();
  for (const match of answer.matchAll(/\[(\d+(?:\s*,\s*\d+)*)\]/g)) {
    for (const n of match[1].split(",")) cited.add(Number(n.trim()));
  }
  return chunks
    .map((c, i) => ({ n: i + 1, source: c.source, similarity: c.similarity }))
    .filter((s) => cited.has(s.n));
}
