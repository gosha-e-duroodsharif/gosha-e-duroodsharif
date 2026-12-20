PP Printing Karachi / Gosha-e-Durood Sharif Live
Cloudflare Pages deployment source

IMPORTANT
- This package contains the complete `site-final` folder used by the Bitbucket pipeline, plus the pipeline configuration.
- The Live website player now uses the YouTube channel live stream instead of the Twitch player.
- The website player will show the YouTube broadcast when the configured YouTube channel is live.
- This code alone does NOT send one broadcast to YouTube and Facebook simultaneously. For that, configure a multistream service or streaming software and connect the YouTube and Facebook destinations. No passwords or stream keys are included in this package.
- Facebook Live can be displayed by adding its public video URL as the `fb` query parameter, for example: https://your-site.example/?fb=https://www.facebook.com/... . The page still requires a valid public Facebook Live video URL.

Cloudflare Pages bindings required by the existing API:
- FEED: KV namespace
- DB: D1 database
- ADMIN_PASS: secret

Bitbucket pipeline:
- Deploys the `site-final` directory to the Cloudflare Pages project named by CLOUDFLARE_PROJECT_NAME.
- Keep the existing repository pipeline variables and Cloudflare credentials configured in Bitbucket.

After deployment, hard-refresh the website (Ctrl+Shift+R) and check:
- /
- /chat.html
- /admin.html
- /api/feed
- /api/chat/messages

No deployment was performed as part of preparing this package.

UI UPDATE
- feed.js: posts ab folder-style cards hain, tap par pop-up mein khulte hain.
- chat.html aur admin.html: naya neela-sunehri style (logic/backend wahi hai).
- index.html aur functions/ mein koi tabdeeli nahi.
- Agar aap ki repo mein manifest.json, icon-192.png, apple-touch-icon.png aur doosri files pehle se site-final mein hain
  to sirf feed.js, chat.html, admin.html replace karein.
- Quran section ka naya UI: surah/para ki list (search ke saath), har aayat ka card (arabi + urdu tarjuma), play/pause/dohrana. Sirf index.html badli hai.
- Kitab Khana: Dawateislami wala frame hata diya. Ab "کتب خانہ" aap ki apni PDF list hai (books/list.txt), "پڑھیں" par kitab page ke andar pop-up mein khulti hai, aur search bhi hai.
  books/list.txt ki har line:  کتاب کا نام | فائل یا لنک (مثلاً: روش روشن | rawash_roshan_fainal.pdf)
- Qari list mein "قاری اسد رضا عطاری المدنی" shamil (mukammal surah ki mp3, archive.org se). Sirf index.html badli hai.
