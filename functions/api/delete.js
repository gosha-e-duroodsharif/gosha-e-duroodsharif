export async function onRequestPost({ request, env }) {
  if (request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  const { id } = await request.json();
  await env.FEED.delete("p:" + id);
  return Response.json({ ok: 1 });
}
