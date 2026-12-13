const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type, x-pass, x-token",
  "access-control-allow-methods": "GET, POST, OPTIONS"
};
export async function onRequest(context) {
  if (context.request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const res = await context.next();
  const h = new Headers(res.headers);
  for (const k in CORS) h.set(k, CORS[k]);
  h.set("cache-control", "no-store");
  return new Response(res.body, { status: res.status, headers: h });
}
