/** Joins class names; skips false or empty values. */
export function cx(...parts: unknown[]): string {
  return parts.flat().filter((p) => typeof p === "string" && p).join(" ");
}
