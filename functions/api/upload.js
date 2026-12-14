export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASS || request.headers.get("x-pass") !== env.ADMIN_PASS) return new Response("no", { status: 401 });
  let b;
  try { b = await request.json(); } catch (e) { return new Response("bad", { status: 400 }); }
  const url = String(b.url || "").trim();
  if (!/^https?:\/\//i.test(url)) return new Response("bad url", { status: 400 });
  // KV metadata ki hadd 1024 bytes hai; lamba link/title ho to put() fail ho jata hai
  if (url.length > 500) return new Response("url too long", { status: 400 });
  const type = ["video", "audio", "image"].includes(b.type) ? b.type : "link";
  const id = Date.now().toString(36);
  const item = { id, title: String(b.title || "").slice(0, 100), url, type, time: Date.now() };
  if (new TextEncoder().encode(JSON.stringify(item)).length > 1000) return new Response("too long", { status: 400 });
  await env.FEED.put("p:" + id, "1", { metadata: item });
  return Response.json(item);
}
