// Cloudinary signed upload. Secret sirf server par rehta hai.
export async function onRequestPost({ request, env }) {
  if (!env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) return new Response("setup", { status: 500 });
  const b = await request.json().catch(() => ({}));
  // x-pass _middleware.js mein check ho chuka hai
  const admin = !!env.ADMIN_PASS && request.headers.get("x-pass") === env.ADMIN_PASS;
  const params = { timestamp: Math.floor(Date.now() / 1000), folder: admin ? "feed" : "chat" };
  let resource = "auto";
  if (!admin) {
    const uid = String(b.uid || "");
    if (!/^[a-z0-9]{8,40}$/i.test(uid)) return new Response("bad", { status: 400 });
    await env.DB.batch([
      env.DB.prepare("CREATE TABLE IF NOT EXISTS banned (uid TEXT PRIMARY KEY)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS sign_log (ip TEXT, ts INTEGER)"),
      env.DB.prepare("DELETE FROM sign_log WHERE ts<?").bind(Date.now() - 600000)
    ]);
    if (await env.DB.prepare("SELECT uid FROM banned WHERE uid=?").bind(uid).first()) return new Response("banned", { status: 403 });
    const ip = request.headers.get("cf-connecting-ip") || "?";
    await env.DB.prepare("INSERT INTO sign_log (ip,ts) VALUES (?,?)").bind(ip, Date.now()).run();
    const c = await env.DB.prepare("SELECT COUNT(*) AS n FROM sign_log WHERE ip=?").bind(ip).first();
    if (c.n > 10) return new Response("slow", { status: 429 });
    const audio = b.kind === "audio";
    resource = audio ? "video" : "image";
    params.allowed_formats = audio ? "webm,ogg,m4a,mp4,mp3" : "jpg,jpeg,png,webp,gif";
  }
  const text = Object.keys(params).sort().map(k => k + "=" + params[k]).join("&") + env.CLOUDINARY_API_SECRET;
  const hash = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text));
  const signature = [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, "0")).join("");
  return Response.json({ resource, fields: { ...params, signature, api_key: env.CLOUDINARY_API_KEY } });
}
