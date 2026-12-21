const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type, x-pass",
  "access-control-allow-methods": "GET, POST, OPTIONS"
};
const WINDOW = 15 * 60 * 1000, MAX = 5;

function reply(res) {
  const h = new Headers(res.headers);
  for (const k in CORS) h.set(k, CORS[k]);
  h.set("cache-control", "no-store");
  return new Response(res.body, { status: res.status, headers: h });
}

// 5 ghalat password ke baad 15 minute ke liye rok
async function guard(request, env) {
  const pass = request.headers.get("x-pass");
  if (pass === null) return null;
  const ip = request.headers.get("cf-connecting-ip") || "?";
  const now = Date.now();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS auth_fail (ip TEXT PRIMARY KEY, n INTEGER, ts INTEGER)").run();
  const row = await env.DB.prepare(
    "INSERT INTO auth_fail (ip,n,ts) VALUES (?1,1,?2) ON CONFLICT(ip) DO UPDATE SET " +
    "n=CASE WHEN ?2-ts>?3 THEN 1 ELSE n+1 END, ts=CASE WHEN ?2-ts>?3 THEN ?2 ELSE ts END RETURNING n"
  ).bind(ip, now, WINDOW).first();
  if (row.n > MAX) return new Response("locked", { status: 429 });
  if (!env.ADMIN_PASS || pass !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  await env.DB.prepare("DELETE FROM auth_fail WHERE ip=?").bind(ip).run();
  return null;
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const blocked = await guard(request, env);
  return reply(blocked || await context.next());
}
