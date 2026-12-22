# NtuVela Travel and Tours website

Static website for NtuVela Travel and Tours (ntuvela.com). Plain HTML, CSS and JavaScript, no build step needed to serve it.

## Hosting (Cloudflare Pages)

- Framework preset: None. Build command: empty. Output directory: `/` (the repository root).
- `_headers` sets the security headers (Content-Security-Policy with hashes for the inline scripts, HSTS, frame protection) and marks every `*.pages.dev` address `noindex`.
- `404.html` is served for missing pages. Clean URLs work: `/privacy-policy` serves `privacy-policy.html`.

## Before launch

- Every page carries `<meta name="robots" content="noindex">` while the site is in review. Remove it at launch.
- Legal pages are drafts for review by a South African attorney. Highlighted `[...]` items need real company details.
- Google Analytics: put the GA4 measurement ID in `GA_ID` at the top of `assets/site-extras.js`. It loads only after a visitor accepts in the cookie bar.
- The Create My Journey form posts to `functions/api/journey.js` (a Cloudflare Pages Function), which emails bookings@ntuvela.com through Resend. It needs one secret in the Pages project, `RESEND_API_KEY`, for Production and Preview. Until that is set the form says it didn't send. Never put the key in this repository.
- Under it, `#contact` is a short question form (`assets/ask.js`). It uses the same function with `kind: 'question'`. Every "Contact us" link leads there.
- reCAPTCHA v3 protects both forms. The public site key goes in `data-recaptcha` on the form in `create-my-journey.html`; the secret key is `RECAPTCHA_SECRET_KEY` in the Pages project. The check is skipped until the secret is set.
- If an inline `<script>` changes, its hash in `_headers` must be regenerated, or the browser will block it.

Photo credits: `img/CREDITS.md`.

Homepage refresh (Dec 2026): photo hero with ivory panel, side-scroll Collection, Touch prints and a split section.

## Chat ("Ask me", the assistant is called Nosiba)

- **Name and picture:** `NAME` at the top of `assets/chat.js`, the `greeting` in `functions/_chat/answers.json`, and `img/chat-bird.webp` (cut to fit its circle, so a new picture needs the same shape and size).
- **Answers:** `functions/_chat/answers.json`. Each entry has the `question`, what it `matches` (this helps the bot recognise it and is never shown) and the `answer`, shown word for word. Only add what the client has confirmed. An entry with `"partial": true` also offers the team.
- **How it answers:** a Cloudflare Workers AI decision model (`clef-flash`) picks one entry or none. It can't write text of its own. A second check asks whether that answer really covers the question. If not, the chat goes to the team. How strict it is: `PICK_MIN` and `FIT_MIN` in `functions/_chat/brain.js`.
- **Cost:** Workers AI has a free daily allowance. On the Workers Free plan it stops when used up, and the chat then offers email. On a paid plan it would be billed instead.
- **Hand-over:** `functions/api/handover.js` emails the chat to `CHAT_TO` through Resend once the secret `RESEND_API_KEY` is set in Cloudflare Pages and the `CHAT_FROM` domain is verified. Until then visitors get a ready-written email to send themselves.
- `wrangler.jsonc` holds the bindings and plain settings, so they can't be edited in the dashboard. Never put secrets in it.
- The hand-over uses the same reCAPTCHA keys as the Create My Journey form, with the action name `chat`. The site key is at the top of `assets/chat.js`.
- Tests: `node --test tests/*.test.mjs`
