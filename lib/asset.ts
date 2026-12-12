const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes files from /public with the base path (needed on GitHub Pages,
 * where the site lives under /<repo-name>). External URLs are left unchanged.
 */
export function asset(path: string): string {
  return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}
