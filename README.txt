GITHUB REPO KE ROOT MEIN (jahan purani index.html hai) YEH SAB RAKHEN:

index.html
chat.html
admin.html
feed.js
functions/api/feed.js
functions/api/upload.js
functions/api/delete.js
functions/api/chat/_middleware.js
functions/api/chat/messages.js
functions/api/chat/members.js      <-- YEH FILE ZAROOR RAKHEN (admin ki members list isi se chalti hai)
functions/api/chat/delete.js
functions/api/chat/ban.js

CLOUDFLARE BINDINGS (Pages -> Settings): FEED (KV namespace feed), DB (D1 database chat), ADMIN_PASS (Secret)

TEST (Ctrl+Shift+R):
/api/feed            -> []
/api/chat/messages   -> {"msgs":[],"dels":[]}
/admin.html , /chat.html
