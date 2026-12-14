export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASS || request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  let b;
  try { b = await request.json(); } catch (e) { return new Response("bad", { status: 400 }); }
  await env.FEED.delete("p:" + String(b.id || ""));
  return Response.json({ ok: 1 });
}
