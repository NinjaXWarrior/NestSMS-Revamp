/**
 * Generate a random alias string for URL shortening
 * @param length - Length of the random string (default: 6)
 * @returns Random alphanumeric string
 */
export function generateRandomAlias(length: number = 6): string {
  return Math.random()
    .toString(36)
    .substring(2, 2 + length);
}

/**
 * Create a shortened URL from components
 * @param domain - The domain to use
 * @param alias - Optional custom alias
 * @param randomAlias - Random alias to use if no custom alias provided
 * @returns The complete shortened URL
 */
export function createShortenedUrl(domain: string, alias: string, randomAlias: string): string {
  const finalAlias = alias.trim() || randomAlias;
  return `${domain}/${finalAlias}`;
}

/**
 * Validate URL format
 * @param url - URL to validate
 * @returns True if URL is valid
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
