let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS members (uid TEXT PRIMARY KEY, token TEXT UNIQUE, name TEXT, ts INTEGER)")
  ]);
  ready = true;
}
const RESERVED = /admin|ایڈمن|ادمن|ایڈ من/i;
const hex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => x.toString(16).padStart(2, "0")).join("");
const isAdmin = (request, env) => !!env.ADMIN_PASS && request.headers.get("x-pass") === env.ADMIN_PASS;

// GET  (admin, ?list=1)  -> sab members aur unke code
// GET  (member, x-token) -> {ok:1,name}  (code sahi hai ya nahi, check karne ke liye)
export async function onRequestGet({ request, env }) {
  await init(env.DB);
  if (isAdmin(request, env)) {
    if (new URL(request.url).searchParams.get("list")) {
      const rows = (await env.DB.prepare("SELECT uid,name,token,ts FROM members ORDER BY ts DESC").all()).results;
      return Response.json({ members: rows });
    }
    return Response.json({ ok: 1, admin: 1 });
  }
  const token = String(request.headers.get("x-token") || "");
  if (!/^[a-f0-9]{32}$/i.test(token)) return new Response("no", { status: 401 });
  const m = await env.DB.prepare("SELECT name FROM members WHERE token=?").bind(token.toLowerCase()).first();
  if (!m) return new Response("no", { status: 401 });
  return Response.json({ ok: 1, name: m.name });
}

// POST (sirf admin)
//   {name:"احمد"}      -> naya member + uska code
//   {remove:"<uid>"}   -> member ko hata do (code foran bekaar)
export async function onRequestPost({ request, env }) {
  await init(env.DB);
  if (!isAdmin(request, env)) return new Response("no", { status: 401 });
  let b;
  try { b = await request.json(); } catch (e) { return new Response("bad", { status: 400 }); }

  if (b.remove) {
    await env.DB.prepare("DELETE FROM members WHERE uid=?").bind(String(b.remove)).run();
    return Response.json({ ok: 1 });
  }

  const name = String(b.name || "").trim().slice(0, 30);
  if (!name) return new Response("name", { status: 400 });
  if (RESERVED.test(name)) return new Response("name reserved", { status: 400 });
  const cnt = await env.DB.prepare("SELECT COUNT(*) AS c FROM members").first();
  if (cnt && cnt.c >= 500) return new Response("limit", { status: 400 });

  const m = { uid: "m" + hex(6), token: hex(16), name, ts: Date.now() };
  await env.DB.prepare("INSERT INTO members (uid,token,name,ts) VALUES (?,?,?,?)").bind(m.uid, m.token, m.name, m.ts).run();
  return Response.json(m);
}
