# NtuVela Travel and Tours website

The website for NtuVela Travel and Tours (ntuvela.com), built with [Lumos for Astro](https://lumosframework.com/): Astro components styled with plain CSS.

## Working on it

Node 22 (see `.nvmrc`).

```
npm install
npm run dev        # live copy at localhost:4321
npm run check      # types
npm run lint       # Lumos rules: spacing, colours and type come from the shared variables
npm test           # form and chat functions
npm run build      # writes the finished site to dist/
```

**Push to `main` and it goes live.** Cloudflare runs `npm run build` on every push and publishes the result, so there's no need to build or commit `dist/`. A push to any other branch gets its own `*.pages.dev` preview. This also works from Stacki: edit, commit, then Publish > Push to GitHub.

## Where things are

| To change                                                 | Go to                                                                             |
| --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Words on a page                                           | `src/pages/<page>.astro`                                                          |
| Collection lines, destinations, FAQ, hosts, values, Touch | `src/data/*.ts` (each is used on every page that shows it)                        |
| Phone, email, menu and footer links                       | `src/data/site.ts`                                                                |
| Colours, type sizes, spacing                              | top of `src/styles/base.css`                                                      |
| Section backgrounds                                       | `theme` on each `<Section>` in the page                                           |
| Header, menu, footer, cookie bar, page transition, cursor | `src/components/global/`                                                          |
| Photos                                                    | `src/assets/img/` (resized and converted at build), credits in `CREDITS.md` there |
| Review state, analytics ID, reCAPTCHA site key            | `src/consts.ts`                                                                   |

Rules for building with Lumos are in `LUMOS.md`.

## Hosting (Cloudflare Pages)

- Build command: `npm run build`, set in the Pages project (since 31 December 2026). `wrangler.jsonc` sets the output folder (`dist`), the bindings and plain settings.
- `dist/_headers` holds the security headers. `integrations/security-headers.mjs` writes it on every build, with a fresh fingerprint for the inline script, so don't edit it by hand.
- Every `*.pages.dev` address is `noindex`.
- `/journeys`, `/educational-travel` and `/booking-terms` are forwarding pages for old links.

## Welcome page (`welcome/`)

The page shown on ntuvela.com while the website is under maintenance. Not in use since the launch on 24 December 2026. Plain HTML, separate from the Astro site and not part of `dist/`.

- It has its own Cloudflare Pages project, so staging is untouched: `ntuvela-welcome`, production branch `main`, no build command, root directory `welcome`. `welcome/wrangler.jsonc` publishes the folder as it is; keep that file, or Cloudflare picks up the main site's settings.
- The words never say or hint that the site is being built or is about to launch (the client's wish).
- The first version had a countdown. To bring it back, take it from commit `984f731`.
- **To show it again:** move the custom domains `ntuvela.com` and `www.ntuvela.com` from the `ntuvela` project to `ntuvela-welcome`. The full site needs them the other way round. Touch no other DNS record: the mailboxes and Resend run on the same domain.

## Settings

- `IN_REVIEW` in `src/consts.ts` is `false` since the launch on 24 December 2026. Set to `true`, it hides every page from search engines and moves link previews to staging.
- Legal pages: update `LEGAL_UPDATED` in `src/consts.ts` when the text changes. Booking terms aren't on the site, because NtuVela sends them to guests directly.
- Google Analytics: put the GA4 measurement ID in `GA_ID` in `src/consts.ts`. It loads only after a visitor accepts in the cookie bar. A sent form or chat is recorded as the event `generate_lead`, with `lead_source` saying which one and none of what the visitor wrote. Visits on `*.pages.dev` are marked `traffic_type: internal`, so Google Analytics can filter them out.
- Both forms post to `functions/api/journey.js`, which emails bookings@ntuvela.com through Resend. It needs the secret `RESEND_API_KEY` in the Pages project. Until that is set the form says it didn't send. Never put the key in this repository.
- reCAPTCHA v3 protects both forms. The public site key is in `src/consts.ts`; the secret is `RECAPTCHA_SECRET_KEY` in the Pages project. The check is skipped until the secret is set.

## Chat ("Ask me", the assistant is called Nosiba)

- **Name and picture:** `NAME` at the top of `public/assets/chat.js`, the `greeting` in `functions/_chat/answers.json`, and `public/img/nosiba-crest.webp` (cut to fit its circle, so a new picture needs the same shape and size).
- **Answers:** `functions/_chat/answers.json`. Each entry has the `question`, what it `matches` (this helps the bot recognise it and is never shown) and the `answer`, shown word for word. Anything about NtuVela itself must be confirmed by the client. General travel facts must be checked first, and their `source` noted (it is never shown). `"risk": true` marks an answer written for a safety, health, visa or legal question; without it, those questions go to the team. An entry with `"partial": true` also offers the team.
- **How it answers:** a Cloudflare Workers AI decision model (`clef-flash`) picks the closest entries or none. It can't write text of its own. A second check asks which of them really covers the question. If none does, the chat goes to the team. How strict it is: `PICK_MIN` and `FIT_MIN` in `functions/_chat/brain.js`.
- **Cost:** Workers AI has a free daily allowance. On the Workers Free plan it stops when used up, and the chat then offers email. On a paid plan it would be billed instead.
- **Hand-over:** `functions/api/handover.js` emails the chat to `CHAT_TO` and a confirmation to the visitor (only when reCAPTCHA vouches for them; it never repeats the chat; its look is in `functions/_mail.js`) through Resend once the secret `RESEND_API_KEY` is set in Cloudflare Pages and the `CHAT_FROM` domain is verified. Until then visitors get a ready-written email to send themselves.
- `wrangler.jsonc` holds the bindings and plain settings, so they can't be edited in the dashboard. Never put secrets in it.
- The hand-over uses the same reCAPTCHA keys as the Create My Journey form, with the action name `chat`. The site key is at the top of `public/assets/chat.js`.
- Tests: `node --test tests/*.test.mjs`
