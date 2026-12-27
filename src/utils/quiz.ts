/**
 * Fisher-Yates shuffle returning a permutation of indices [0, ..., length - 1].
 * Used to shuffle quiz and exam answer options once per attempt while keeping
 * grading anchored to the original option index.
 */
export function shuffleIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}
