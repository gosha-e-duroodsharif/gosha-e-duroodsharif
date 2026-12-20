export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASS || request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  const { id } = await request.json();
  await env.DB.prepare("UPDATE messages SET del=1 WHERE id=?").bind(parseInt(id, 10) || 0).run();
  return Response.json({ ok: 1 });
}
