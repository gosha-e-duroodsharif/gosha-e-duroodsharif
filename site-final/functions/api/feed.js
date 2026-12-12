export async function onRequestGet({ env }) {
  const l = await env.FEED.list({ prefix: "p:", limit: 1000 });
  const items = l.keys.map(k => k.metadata).filter(Boolean).sort((a, b) => b.time - a.time);
  return new Response(JSON.stringify(items), {
    headers: {
      "content-type": "application/json",
      "access-control-allow-origin": "*",
      "cache-control": "no-store"
    }
  });
}
