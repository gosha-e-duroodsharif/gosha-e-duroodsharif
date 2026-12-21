let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT, name TEXT, text TEXT, mtype TEXT, murl TEXT, admin INTEGER DEFAULT 0, del INTEGER DEFAULT 0, ts INTEGER)"),
    db.prepare("CREATE TABLE IF NOT EXISTS banned (uid TEXT PRIMARY KEY)")
  ]);
  ready = true;
}
const COLS = "id,uid,name,text,mtype,murl,admin,ts";
function pub(r, me) {
  return { id: r.id, name: r.name, text: r.text, type: r.mtype, url: r.murl, admin: r.admin, ts: r.ts, mine: r.uid === me ? 1 : 0 };
}

export async function onRequestGet({ request, env }) {
  await init(env.DB);
  const q = new URL(request.url).searchParams;
  const since = parseInt(q.get("since") || "0", 10) || 0;
  const me = String(q.get("uid") || "");
  let rows;
  if (since > 0) {
    rows = (await env.DB.prepare("SELECT " + COLS + " FROM messages WHERE id>? AND del=0 ORDER BY id LIMIT 100").bind(since).all()).results;
  } else {
    rows = (await env.DB.prepare("SELECT " + COLS + " FROM messages WHERE del=0 ORDER BY id DESC LIMIT 60").all()).results.reverse();
  }
  const dels = (await env.DB.prepare("SELECT id FROM messages WHERE del=1 AND id>(SELECT COALESCE(MAX(id),0)-150 FROM messages)").all()).results.map(r => r.id);
  return Response.json({ msgs: rows.map(r => pub(r, me)), dels });
}

export async function onRequestPost({ request, env }) {
  await init(env.DB);
  let b;
  try { b = await request.json(); } catch (e) { return new Response("bad", { status: 400 }); }
  const uid = String(b.uid || "");
  if (!/^[a-z0-9]{8,40}$/i.test(uid)) return new Response("bad uid", { status: 400 });
  const isAdmin = !!env.ADMIN_PASS && request.headers.get("x-pass") === env.ADMIN_PASS;
  const name = String(b.name || "").trim().slice(0, 30);
  if (!name) return new Response("name", { status: 400 });
  if (!isAdmin && /admin|ایڈمن|ادمن|ایڈ من/i.test(name)) return new Response("name reserved", { status: 400 });
  const type = ["text", "image", "audio"].includes(b.type) ? b.type : "text";
  const text = String(b.text || "").trim().slice(0, 1000);
  let url = "";
  if (type !== "text") {
    url = String(b.url || "");
    if (!/^https:\/\/res\.cloudinary\.com\/tw5vr1yj\//i.test(url)) return new Response("bad url", { status: 400 });
  } else if (!text) return new Response("empty", { status: 400 });

  const ban = await env.DB.prepare("SELECT uid FROM banned WHERE uid=?").bind(uid).first();
  if (ban) return new Response("banned", { status: 403 });

  const now = Date.now();
  const last = await env.DB.prepare("SELECT ts FROM messages WHERE uid=? ORDER BY id DESC LIMIT 1").bind(uid).first();
  if (last && now - last.ts < 800) return new Response("slow", { status: 429 });

  const r = await env.DB.prepare("INSERT INTO messages (uid,name,text,mtype,murl,admin,ts) VALUES (?,?,?,?,?,?,?)")
    .bind(uid, name, text, type, url, isAdmin ? 1 : 0, now).run();
  if (Math.random() < 0.05) {
    await env.DB.prepare("DELETE FROM messages WHERE id < (SELECT MAX(id)-2000 FROM messages)").run();
  }
  return Response.json({ id: r.meta.last_row_id });
}
