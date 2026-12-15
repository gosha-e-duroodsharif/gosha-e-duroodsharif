let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS members (uid TEXT PRIMARY KEY, token TEXT UNIQUE, name TEXT, ts INTEGER)"),
    db.prepare("CREATE TABLE IF NOT EXISTS presence (uid TEXT PRIMARY KEY, name TEXT, admin INTEGER DEFAULT 0, ts INTEGER)")
  ]);
  ready = true;
}

// Kaun hai? Admin (x-pass) ya member (x-token). Warna null.
async function who(request, env) {
  const pass = request.headers.get("x-pass");
  if (env.ADMIN_PASS && pass === env.ADMIN_PASS) return { admin: true, uid: "admin", name: null };
  const token = String(request.headers.get("x-token") || "");
  if (!/^[a-f0-9]{32}$/i.test(token)) return null;
  const m = await env.DB.prepare("SELECT uid,name FROM members WHERE token=?").bind(token.toLowerCase()).first();
  return m ? { admin: false, uid: m.uid, name: m.name } : null;
}

const WINDOW = 45000; // 45 second ke andar heartbeat aya ho to "online"

async function list(env, me) {
  const rows = (await env.DB.prepare("SELECT uid,name,admin FROM presence WHERE ts>? ORDER BY admin DESC, name LIMIT 200")
    .bind(Date.now() - WINDOW).all()).results;
  return rows.map(r => ({ name: r.name, admin: r.admin, me: r.uid === me.uid ? 1 : 0 }));
}

// GET -> {online:[{name,admin,me}]}
export async function onRequestGet({ request, env }) {
  await init(env.DB);
  const me = await who(request, env);
  if (!me) return new Response("not allowed", { status: 401 });
  return Response.json({ online: await list(env, me) });
}

// POST (heartbeat, har ~20 second) -> apna online hona likho, phir fehrist wapas do
export async function onRequestPost({ request, env }) {
  await init(env.DB);
  const me = await who(request, env);
  if (!me) return new Response("not allowed", { status: 401 });
  let b = {};
  try { b = await request.json(); } catch (e) {}
  const name = me.admin ? (String(b.name || "").trim().slice(0, 30) || "ایڈمن") : me.name;
  const now = Date.now();
  await env.DB.prepare("INSERT INTO presence (uid,name,admin,ts) VALUES (?,?,?,?) ON CONFLICT(uid) DO UPDATE SET name=excluded.name, admin=excluded.admin, ts=excluded.ts")
    .bind(me.uid, name, me.admin ? 1 : 0, now).run();
  if (Math.random() < 0.02) {
    await env.DB.prepare("DELETE FROM presence WHERE ts<?").bind(now - 86400000).run();
  }
  return Response.json({ online: await list(env, me) });
}
