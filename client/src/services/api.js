/**
 * @file client/src/services/api.js
 * @brief Centralizes browser requests to the Express API and normalizes HTTP errors.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// All calls to the Express API go through here.
// Same origin (Vite proxy), so the session cookie is sent automatically.
/**
 * @brief Sends a same-origin API request with an optional JSON body.
 * @param path Endpoint path relative to /api, including its leading slash.
 * @param method HTTP method, defaulting to GET.
 * @param body Optional value to serialize as JSON.
 * @return A promise resolving to the parsed response body or null for a 204 or unreadable body.
 * @throws Error If the network request fails or the API returns a non-2xx status.
 * HTTP errors carry status and errors properties.
 */
export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  // 204 (logout) has no body; anything else should be JSON
  const data = res.status === 204 ? null : await res.json().catch(
    /** @brief Uses null when the response cannot be parsed as JSON. */
    () => null
  );

  if (!res.ok) {
    const err = new Error(data?.errors?.[0] ?? `Request failed (${res.status})`);
    err.status = res.status;
    err.errors = data?.errors ?? [err.message];
    throw err;
  }
  return data;
}
