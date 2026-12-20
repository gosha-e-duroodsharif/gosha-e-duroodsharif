export async function onRequestPost({ request, env }) {
  if (request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  const b = await request.json();
  const url = String(b.url || "").trim();
  if (!/^https?:\/\//i.test(url)) return new Response("bad url", { status: 400 });
  const type = ["video", "audio", "image"].includes(b.type) ? b.type : "link";
  const id = Date.now().toString(36);
  const item = { id, title: String(b.title || "").slice(0, 200), url, type, time: Date.now() };
  await env.FEED.put("p:" + id, "1", { metadata: item });
  return Response.json(item);
}
