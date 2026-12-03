/**
 * Prefix for files served from public/.
 *
 * Empty in production, where the site is served from the domain root. The
 * static export sets it to ".." because its pages sit one level deep (/ar/,
 * /en/), which lets the same build be hosted under any sub-path.
 */
const BASE = process.env.NEXT_PUBLIC_ASSET_BASE ?? ""

export function asset(path: string): string {
  return BASE ? `${BASE}${path}` : path
}
