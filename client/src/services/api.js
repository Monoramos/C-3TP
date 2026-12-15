// All calls to the Express API go through here.
// Same origin (Vite proxy), so the session cookie is sent automatically.
export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  // 204 (logout) has no body; anything else should be JSON
  const data = res.status === 204 ? null : await res.json().catch(() => null);

  if (!res.ok) {
    const err = new Error(data?.errors?.[0] ?? `Request failed (${res.status})`);
    err.status = res.status;
    err.errors = data?.errors ?? [err.message];
    throw err;
  }
  return data;
}