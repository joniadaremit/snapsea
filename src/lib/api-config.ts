/**
 * Get the base URL for API calls
 * Automatically detects environment and returns appropriate URL
 */
export function getBaseUrl(): string {
  // If NEXT_PUBLIC_BASE_URL is set, use it
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL;
  }

  // For client-side (browser)
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }

  // For server-side
  // Check for Vercel environment
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  // Check for custom domain
  if (process.env.NEXT_PUBLIC_DOMAIN) {
    return `https://${process.env.NEXT_PUBLIC_DOMAIN}`;
  }

  // Default to localhost for development
  return 'http://localhost:3000';
}

/**
 * Get the full API URL for internal API routes
 */
export function getApiUrl(endpoint: string): string {
  const baseUrl = getBaseUrl();
  return `${baseUrl}/api${endpoint}`;
}
