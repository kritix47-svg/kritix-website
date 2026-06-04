# KriTix Production Deployment

This file tracks the production route for the full website with login, members, admin, moderation, URL uploads, and email.

## Current Launch Route

- Code deploy source is a private GitHub repository. Do not use a public repo.
- Cloudflare remains the front door for DNS, HTTPS, proxy/security, and inbound email routing.
- Cloudflare Email Routing receives `admin@kritix.co.za`.
- Resend sends outbound transactional email from `admin@kritix.co.za`.
- `kritix47@gmail.com` is the protected owner/setup identity.
- Koyeb Free Web Service hosts the Node app.
- Neon Free Postgres is the persistent production database.
- Production starts from a clean Neon database. Do not upload `data/kritix.db` or local exports.
- Direct file/video uploads stay disabled; members submit clip URLs only.

## Required Environment Variables

Production host on Koyeb:

```txt
PORT=8000
HOST=0.0.0.0
DATABASE_URL=postgres://...
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=KriTix <admin@kritix.co.za>
KRITIX_OWNER_PASSWORD=...
NODE_ENV=production
```

Local development:

```txt
PORT=4748
HOST=127.0.0.1
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=KriTix <admin@kritix.co.za>
```

Never commit `.env`, `DATABASE_URL`, Resend keys, passwords, `data/kritix.db`, `data/uploads/`, or `data/exports/`.

## Deployment Checklist

1. Run `npm test` locally.
2. Run `git status --short` and confirm no secrets or local data are staged.
3. Create a private GitHub repo under the owner account.
4. Add the private GitHub remote locally and push only tracked safe files.
5. Create a clean Neon Postgres database.
6. Temporarily set `DATABASE_URL` only in the local shell and run `npm run db:apply`.
7. Temporarily set `KRITIX_OWNER_PASSWORD` only in the local shell and run `npm run owner:ensure`.
8. Create the Koyeb Node web service from the private GitHub repo.
9. Add production environment variables to Koyeb.
10. Deploy on Koyeb with `npm start`.
11. Run smoke against the Koyeb URL before changing DNS: `SMOKE_BASE_URL=https://your-koyeb-url npm run smoke`.
12. Manually test homepage, signup/login, owner/admin, moderation, URL clip submission, and Resend-backed account emails.
13. Move Cloudflare root and `www` routes from the temporary preview to Koyeb only after Koyeb smoke/manual checks pass.
14. Run final smoke after DNS cutover: `SMOKE_BASE_URL=https://kritix.co.za npm run smoke`.

## Safety Checks

- Cloudflare DNS cutover only after the Koyeb URL passes smoke and manual checks.
- `HOST=0.0.0.0` is for Koyeb production only.
- Local development stays on `HOST=127.0.0.1`.
- `.gitignore` must continue to ignore `.env`, `data/`, exports, uploads, backups, and `node_modules/`.
- Clean Neon launch avoids carrying local test/private rows into production.
- Owner account is `kritix47@gmail.com`; its role must stay `owner`.
- Pending uploads stay hidden until moderator/admin/owner approval.
- Approved public community clips show for 14 days.

## Important Constraints

- Cloudflare Workers cannot run this Node server as-is.
- Koyeb free hosting may sleep after inactivity; that is acceptable for early launch.
- Neon Free storage should be enough because uploads are URLs, not stored videos.
