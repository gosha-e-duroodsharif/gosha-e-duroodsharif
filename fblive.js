let cache = { t: 0, url: "" };
export async function onRequestGet({ env }) {
  if (!env.FB_PAGE_ID || !env.FB_TOKEN) return Response.json({ url: "", setup: false });
  if (Date.now() - cache.t > 60000) {
    try {
      const u = "https://graph.facebook.com/v26.0/" + env.FB_PAGE_ID + "/live_videos?broadcast_status=" +
        encodeURIComponent('["LIVE"]') + "&fields=status,permalink_url&access_token=" + encodeURIComponent(env.FB_TOKEN);
      const j = await (await fetch(u)).json();
      if (j.error) return Response.json({ error: j.error.message }, { status: 502 });
      const v = (j.data || []).find(x => x.status === "LIVE");
      const p = v ? v.permalink_url || "" : "";
      cache = { t: Date.now(), url: p.startsWith("/") ? "https://www.facebook.com" + p : p };
    } catch (e) {
      return Response.json({ error: "facebook" }, { status: 502 });
    }
  }
  return Response.json({ url: cache.url });
}
