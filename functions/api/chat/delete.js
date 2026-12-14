export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASS || request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  let b;
  try { b = await request.json(); } catch (e) { return new Response("bad", { status: 400 }); }
  await env.DB.prepare("UPDATE messages SET del=1 WHERE id=?").bind(parseInt(b.id, 10) || 0).run();
  return Response.json({ ok: 1 });
}
