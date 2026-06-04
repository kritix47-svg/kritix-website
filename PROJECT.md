# KriTix Website Project Notes

This file tracks project structure and technical documentation. Keep brand-only guidance in `BRAND.md`.

## Important Files

These are the files that matter most for the working website.

| File | Purpose | Edit Carefully |
| --- | --- | --- |
| `index.html` | Main public homepage experience. | Yes |
| `styles.css` | All site styling, themes, layout, responsive behaviour, and animations. | Yes |
| `script.js` | Frontend behaviour: theme switching, clips, auth UI, view-as mode, uploads, moderation UI, admin UI. | Yes |
| `server.js` | Local Node server, API routes, auth, roles, database access, security checks. | Very carefully |
| `.env.example` | Example local environment config for Resend and server host/port. | Copy to `.env`, do not put secrets in docs |
| `data/kritix.db` | Local SQLite database containing users, sessions, uploads, comments, audit logs, tokens. | Do not manually edit unless backing up first |
| `data/uploads/` | Private stored upload files waiting for moderation. | Do not expose publicly |
| `Backup KriTix Database.bat` | Manual local database backup helper. | Run before risky backend/data changes |

## Page Files

These are standalone website pages. They should stay visually aligned with the homepage.

## Page Structure

The homepage still acts as the main experience, but key community areas now also have standalone static pages:

- `index.html`
- `members.html`
- `groups.html`
- `file-share.html`
- `forum.html`
- `support.html`
- `build-log.html`
- `privacy.html`
- `terms.html`
- `cookies.html`
- `upload-terms.html`
- `affiliate-disclosure.html`
- `admin.html`
- `moderation.html`

These pages use the same brand assets, theme toggle, particle background, and responsive CSS as the homepage.

`members.html` now reads the signed-in profile from `/api/profile` and shows tier badges, security status, support total, and upload history.

## Planned Visual Work

- Refine tier badges for Spawn, Loadout, Killstreak, and Prestige so they feel like collectible gaming ranks across profile, support, and Discord-role notes.

## Asset Folders

| Folder | Purpose |
| --- | --- |
| `assets/brand/logo/` | KriTix K logo mark in black and white. |
| `assets/brand/name/` | KriTix name mark in black and white. |
| `assets/brand/lockup/` | Combined logo + name lockups in black and white. |
| `assets/game-logos/` | Game logos used in the moving banner. |
| `assets/social-icons/` | Footer/header social platform icons. |
| `assets/favicon.png` | Browser tab/bookmark icon. |
| `assets/kritix-setup.jpg` | Setup image used on the site. |

The older root asset files remain for compatibility:

- `assets/kritix-logo-mark.png`
- `assets/kritix-name-mark.png`
- `assets/kritix-logo-name.png`

## Supporting Docs

- `BRAND.md`: colours, themes, logos, motion, and brand rules.
- `PERMISSIONS.md`: tier and role access rules used by the backend and admin UI.
- `SECURITY_REVIEW.md`: local security controls and launch blockers.
- `POLICIES.md`: working legal/policy draft for privacy, uploads, community rules, and launch requirements.
- `BACKUP.md`: manual local database backup and restore notes.
- `DEPLOYMENT.md`: production hosting route, required environment variables, and launch checklist.
- `build-log.html`: public website version/update history for visitors who want the nerdy changelog.

## Analytics And Monetization

- Production now has local analytics event logging for page views, outbound clicks, store intent, Discord/social intent, support intent, and signup intent.
- Owner-only analytics summaries live in the Admin page and are not visible to moderators, admins, members, or public visitors.
- Owner-only settings prepare GA4, Search Console, AdSense, and affiliate disclosure without enabling third-party scripts yet.
- Owner-only manual platform stats can now be recorded for YouTube, TikTok, Facebook, Instagram, X, Twitch, Kick, Rumble, Discord, and Website. Each platform can be marked as Manual, API pending, Connected, or Disabled.
- Visitor consent controls gate analytics/marketing tracking.
- Google Analytics 4, Search Console, affiliate tracking, ads, and social platform API imports are planned but not connected yet.
- Ads should stay separate from merch and fit the creator picks/affiliate area first; broad ad networks should wait until policies, consent, and launch content are ready.

## Email Routing

- Public contact email: `admin@kritix.co.za`.
- Cloudflare Email Routing forwards `admin@kritix.co.za` to `kritix47@gmail.com`.
- `kritix47@gmail.com` remains the protected owner login and private destination inbox.
- Cloudflare Email Routing is inbound forwarding only.
- Outbound transactional email is prepared for Resend through `RESEND_API_KEY` and optional `RESEND_FROM_EMAIL`.
- If no Resend API key is configured, verification, reset, 2FA, upload, payment, and account notifications stay in the local dev queue.
- Copy `.env.example` to `.env` and add `RESEND_API_KEY` only after the Resend sending domain/address is verified.
- Direct member file uploads are paused. Members should submit clip URLs only until storage is deliberately added.

## Launch Prep

- Admin has a private Launch panel that checks Resend config, policy pages, URL-only uploads, storage deferral, manual payments, backup readiness, and security headers/rate limits.
- Run `Backup KriTix Database.bat` before production-impacting changes.
- Direct file uploads, R2, payment automation, and social API imports are intentionally out of scope for this launch-prep phase.
- Full production hosting should use Cloudflare as the front door, Koyeb for the Node server, Neon Postgres for persistent data, and Resend for outbound transactional email.

## Files To Avoid Editing Casually

- `data/kritix.db`: live local database. Back it up before any direct changes.
- `data/uploads/`: private member-upload storage. Never serve this folder directly.
- `server.js`: contains auth, roles, protected pages, and security checks. Test after every change.
- Brand image assets: replace only with intentional black/white logo variants.

## Local Preview

The local preview server should run on:

- `http://127.0.0.1:4748`

The server redirects `localhost:4748` to `127.0.0.1:4748` so browser login cookies stay on one local address.

Keep this as PC-only mode unless deliberately testing on a phone over local Wi-Fi.
