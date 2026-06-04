# KriTix Local Security Review

This is the current local-development security checklist for the KriTix website.

## Implemented

- Server binds to `127.0.0.1` by default.
- Protected pages require a valid session, tier, or role.
- Admin APIs require Admin or Owner.
- Moderation APIs require Moderator, Admin, or Owner.
- Owner account using `kritix47@gmail.com` cannot be downgraded.
- Session cookies use `HttpOnly` and `SameSite=Lax`.
- Static serving blocks `data/`, database files, `.env`, and `server.js`.
- API JSON body limit is 1MB.
- API rate limiting is active for signup, login, reset, 2FA, upload, moderation, admin, and general API routes.
- Basic production-style security headers and a Content Security Policy are applied to local responses.
- Email verification token flow exists.
- Password reset token flow exists.
- Optional email-code 2FA prototype exists.
- URL upload requests save platform/game metadata and require Loadout or higher. Direct member file uploads are paused.
- Comment creation saves to the database and requires Killstreak or higher.
- Reaction creation saves to the database and requires Loadout or higher.
- Audit logs are recorded and visible in Admin.
- Local analytics events are recorded without storing visitor IP addresses.
- Owner-only analytics summaries require the protected owner role.
- Analytics events are gated by visitor consent in the frontend.
- Owner settings for analytics, GA4, ads, and affiliate disclosure require the protected owner role.
- Owner-only manual platform stats are stored locally without third-party social account tokens.
- Community filter blocks severe hateful, racist, threatening, and abusive terms.

## Not Production Ready Yet

- Tokens are surfaced only when the transactional sender is not configured, so local testing can continue.
- Email is queued in the database and prepared for Resend through `RESEND_API_KEY`; without that key, notifications remain in dev queue status.
- Direct member file uploads are disabled for launch prep. Old private upload folders are not public.
- If direct files return later, use R2 or another storage provider with scanning, quotas, and signed media delivery.
- No CAPTCHA or bot protection exists yet.
- Google Analytics, Search Console, ads, affiliate tracking, and social platform API imports are not connected yet.
- Public tracking consent UI exists and public policy pages now cover cookies, uploads, affiliates, terms, and privacy at a launch-prep level.
- Production deployment headers/CSP need a final pass after the real host and third-party services are locked.
- Manual local backup instructions and a backup script exist, but cloud/offsite backups are not automated.
- No professional legal review has been completed.

## Launch Requirements

- Use HTTPS only.
- Configure Resend or another real transactional email provider.
- Remove dev token exposure.
- Add CAPTCHA or bot protection to signup/login/reset.
- Keep direct file storage disabled until R2/storage, virus scanning, and signed delivery are deliberately added.
- Run manual backups before risky backend/data changes and add offsite backups before a larger public launch.
- Add production logging and monitoring.
- Review Privacy Policy, Terms, Cookie Policy, Upload Terms, and Affiliate Disclosure before launch.
