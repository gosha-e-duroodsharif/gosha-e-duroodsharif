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
