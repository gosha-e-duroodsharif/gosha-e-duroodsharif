export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASS || request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  const { id } = await request.json();
  const m = await env.DB.prepare("SELECT uid FROM messages WHERE id=?").bind(parseInt(id, 10) || 0).first();
  if (!m) return new Response("none", { status: 404 });
  await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO banned (uid) VALUES (?)").bind(m.uid),
    env.DB.prepare("UPDATE messages SET del=1 WHERE uid=?").bind(m.uid)
  ]);
  return Response.json({ ok: 1 });
}
