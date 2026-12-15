GITHUB REPO KE ROOT MEIN (purani files badal dein):

index.html                         <-- NAYI (chat ke saath laal badge)
chat.html                          <-- NAYI (notification, online box, dialog)
admin.html
feed.js
functions/api/feed.js
functions/api/upload.js
functions/api/delete.js
functions/api/chat/_middleware.js
functions/api/chat/messages.js
functions/api/chat/members.js
functions/api/chat/online.js       <-- NAYI FILE (online list)
functions/api/chat/delete.js
functions/api/chat/ban.js

BINDINGS (Cloudflare Pages -> Settings): FEED (KV), DB (D1 'chat'), ADMIN_PASS (Secret)

Deploy ke baad: Retry deployment, phir Ctrl+Shift+R.
Agar purana sw.js cache kare to sw.js mein cache version number barha dein (v1 -> v2).

TEST:
/api/chat/messages  -> login ke baghair 'not allowed' (theek hai)
/api/chat/online    -> login ke baghair 'not allowed' (theek hai)
/chat.html          -> upar hara box: "چیٹ چل رہی ہے  |  آن لائن: N"
