/**
 * Parse Tailwind class string into array
 */
export function parseClassString(cls: string) {
  return cls
    .split(/\s+/)
    .map(c => c.trim())
    .filter(Boolean)
}