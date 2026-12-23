/** School server address. Fixed — not user-configurable. */
export const DEFAULT_API = 'http://2.28.77.13';

/** Address every driver-app request should use right now. */
export function getApiBase() {
  return DEFAULT_API;
}

/** No-op kept for callers that await this before the first request. */
export async function loadApiBase() {
  return DEFAULT_API;
}
