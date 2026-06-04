# KriTix Revenue And Growth Tracker

Last reviewed: 2026-06-01

This tracker keeps the website monetization plan in one place. Status meanings:

- Done: usable locally now.
- Partial: structure exists, but more setup is needed before it can make reliable money.
- Planned: not built yet.
- Later: useful, but not first priority.

## Current Website Snapshot

| Area | Current Status | Notes | Next Step |
| --- | --- | --- | --- |
| Static/public pages | Done | Homepage, Support, Members, Groups, File Share, Forum, Moderation, Admin, Build Log exist. | Keep page messaging aligned as monetization changes. |
| Local backend | Done | `server.js` handles auth, sessions, roles, tiers, uploads, comments, reactions, admin, moderation, analytics, settings, and Discord widget proxy. | Keep testing after every backend change. |
| Database | Done | Local SQLite database exists at `data/kritix.db`; manual backup instructions and a backup script exist. | Add offsite/cloud backups before a larger public launch. |
| Merch store | Partial | Spring merch links and local merch images exist. Checkout is handled by Spring. | Add stronger homepage merch CTA and campaign copy. |
| Support tiers | Partial | Spawn, Loadout, Killstreak, Prestige are visible and gated. PayPal and StreamLabs links exist. | Add payment webhook or membership platform. |
| Manual support records | Done | Admin can record manual support/payments and update member tier/support total. | Use this until automatic payments are connected. |
| Member accounts | Partial | Signup, login, sessions, profile, upload history, email verification token flow, password reset token flow, and 2FA prototype exist. Resend-ready sending is prepared, with local dev queue fallback when no key is configured. | Configure Resend keys and keep dev token exposure disabled in sender mode. |
| Discord community | Partial | Discord invite and widget proxy exist. Tier copy mentions Discord roles. | Automate Discord role assignment later. |
| File uploads | Partial | URL-only member upload requests, platform/game details, consent, weekly limits, moderation, and approved community clips exist. Direct file uploads are paused to avoid storage cost and reduce launch risk. | Keep URL-only for launch; revisit R2/storage later if needed. |
| Forum/comments | Partial | Comments and moderation exist; Killstreak tier gate exists. | Build richer forum threads and notification flow. |
| Creator Picks | Partial | Placeholder affiliate categories exist. | Replace placeholders with real affiliate products and disclosures. |
| Ads | Planned | Owner settings prepare AdSense, but ads are not connected. | Wait until policies, consent, and enough content are ready. |
| Analytics | Partial | First-party local analytics, owner dashboard, top pages/clicks, consent gating, and owner settings exist. | Connect GA4 and Search Console later. |
| Platform stats | Partial | Owner can manually track social/platform stats in Admin. | Add API imports later if worth it. |
| Email/newsletter | Partial | Forms and marketing consent exist. Cloudflare Email Routing receives `admin@kritix.co.za`; outbound transactional email is Resend-ready and uses dev queue fallback without an API key. | Configure Resend for transactional email, then choose a marketing email tool later. |
| Policies | Partial | Public Privacy, Terms, Cookie, Upload Terms, and Affiliate Disclosure pages exist, backed by the working policy draft. | Legal wording still needs final review before a wider launch. |
| Security | Partial | Local security controls, CSP headers, stronger route rate limits, URL-only uploads, and manual backups are documented. Dev tokens are only exposed when no transactional sender is configured. | Configure Resend, add CAPTCHA, offsite backups, HTTPS deployment review, and final review. |

## Monetization Plan Tracker

| Priority | Plan | Status | Why It Matters | Implementation Notes |
| --- | --- | --- | --- | --- |
| P0 | Manual supporter payments | Partial | Fastest path to money before automation. | Keep PayPal/StreamLabs. Use Admin manual support records to confirm payments and assign tiers. |
| P0 | Stronger support CTA | Planned | Current hero focuses on clips/Discord; support should be easier to find. | Add `Support KriTix` or `Unlock Loadout` near hero and under clips. |
| P0 | Merch sales push | Partial | Spring already handles checkout, so this can earn fastest. | Promote sticker, desk mat, tumbler, tee first; add limited drop messaging. |
| P0 | Affiliate Creator Picks | Partial | Gear/tech buyer traffic can earn better than general gaming traffic. | Add real links for PC hardware, streaming gear, game/server tools, and label disclosures. |
| P0 | Email capture | Partial | Needed for merch drops, supporters, affiliate deals, and launches. | Connect form to email provider; keep marketing opt-in separate. |
| P1 | Google Analytics 4 | Planned | Needed to measure traffic, CTR, pages, and funnel quality. | Owner settings already have GA4 ID field; only enable after consent and policy pages. |
| P1 | Google Search Console | Planned | Needed for SEO indexing and article growth. | Verify domain and record status in owner settings. |
| P1 | SEO money articles | Planned | Long-term traffic for affiliate/ad income. | Create articles around gaming gear, streaming setup, OBS, FPS settings, PC builds, and South African buying guides. |
| P1 | Paid Discord roles | Partial | Website tiers already map to Discord value. | Start manual role assignment; automate with Discord bot/webhook later. |
| P1 | Paid upload/review perks | Partial | Upload limits already match tiers. | Add clear sales copy: more uploads, priority review, featured clips. |
| P1 | Clip editing/setup services | Planned | Service income can work before traffic is large. | Add a service block: clip edit, OBS help, PC/game optimization, setup review. |
| P1 | Digital downloads | Planned | Good margin and fits File Share/member hub. | Sell OBS packs, overlays, wallpapers, configs, settings guides. |
| P2 | AdSense | Planned | Useful once original content and traffic exist. | Add only after Privacy/Cookie pages, consent, and enough article content. Do not encourage ad clicks. |
| P2 | Sponsor packages | Planned | Best once audience and stats are visible. | Use manual platform stats and site analytics to create sponsor one-pager. |
| P2 | Tournaments/events | Planned | Can grow Discord and create sponsor/entry-fee opportunities. | Start small with free events, then prize/sponsor events. |
| P2 | Automated payment webhooks | Planned | Removes manual tier assignment. | Choose Stripe/PayPal/Patreon/Ko-fi/Memberful-style stack. |
| P2 | Automated Discord roles | Planned | Makes paid Discord access scalable. | Connect payment/tier state to Discord role bot. |
| P3 | Ezoic/Mediavine/Raptive | Later | Higher ad revenue networks require stronger traffic/content. | Revisit after consistent traffic and policy readiness. |
| P3 | Social API imports | Later | Useful for reporting, but not needed to start earning. | Keep manual stats until the value is clear. |

## Metrics To Track

| Metric | Status | Where It Fits | Target Use |
| --- | --- | --- | --- |
| Pageviews | Partial | Local analytics already logs page views. | Find pages that deserve ads, affiliate links, or better CTAs. |
| Outbound clicks | Partial | Local analytics tracks outbound/store/social/support intent. | Compare merch, support, Discord, and affiliate performance. |
| CTR | Partial | Track CTA clicks, not ad manipulation. | Improve `Unlock`, `View on Spring`, `Join Discord`, and future affiliate buttons. |
| RPM | Planned | Applies once ads are live. | Compare ad revenue per 1,000 views against supporter/affiliate revenue. |
| CPC | Planned | Applies once ads/affiliate data exists. | Learn which gear/content topics attract buyer intent. |
| Conversion rate | Planned | Needs payment/affiliate reporting. | Measure visitor-to-supporter, visitor-to-merch, and visitor-to-affiliate outcomes. |
| Email opt-in rate | Planned | Needs live email provider. | Measure how well the site builds an owned audience. |
| Supporter count | Partial | Admin payments and member tiers can track it manually. | Main early revenue KPI. |
| Support total | Partial | User profiles and admin records include support total. | Show value of supporters and identify best tiers. |
| Upload activity | Partial | Member upload history and moderation queue exist. | Prove community value behind paid tiers. |

## Recommended Build Order

| Step | Task | Status |
| --- | --- | --- |
| 1 | Make support and merch CTAs more visible on homepage. | Next |
| 2 | Replace Creator Picks placeholders with real affiliate product cards and disclosure labels. | Next |
| 3 | Add a services section for clip editing, OBS/setup help, and PC/game optimization. | Next |
| 4 | Configure Resend for signup, verification, reset, 2FA, upload alerts, and important admin notifications. | Next |
| 5 | Add real Privacy Policy, Terms, Cookie Policy, Upload Terms, and affiliate disclosure pages. | Done |
| 6 | Connect GA4 and Search Console after consent/policy pages are ready. | Later |
| 7 | Publish SEO money articles and internal links to Creator Picks. | Later |
| 8 | Add payment webhook or membership platform for automatic tier unlocks. | Later |
| 9 | Automate Discord roles from website tier/payment status. | Later |
| 10 | Add AdSense only after enough content, policy readiness, and consent controls. | Later |

## Launch Blockers Before Public Release

| Blocker | Why It Matters | Current Status |
| --- | --- | --- |
| Dev token exposure | Tokens are useful for local testing but unsafe publicly. | Hidden automatically once Resend sender config exists. |
| Real email sending | Verification, password reset, 2FA, alerts, and important admin notifications need live delivery. | Resend-ready, but API key/domain setup still needed. |
| CAPTCHA/bot protection | Signup/login/reset can be abused publicly. | Not added. |
| Upload scanning/storage | Direct video files need safer storage, scanning, and signed delivery. | Deferred; launch-prep flow is URL-only. |
| Backups | SQLite database needs a recovery plan. | Manual local backup script and notes added; offsite backup still needed. |
| Legal pages | Ads, analytics, uploads, accounts, and payments require clear policies. | Public launch-prep pages added; final legal review still needed. |
| HTTPS/deployment headers | Required for secure production auth and browser trust. | Cloudflare HTTPS is active for the preview domain; production CSP/headers need final host review. |
