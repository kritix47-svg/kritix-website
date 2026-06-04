# KriTix Production Deployment

This file tracks the production route for the full website with login, members, admin, moderation, URL uploads, and email.

## Current Recommended Route

- Cloudflare remains the front door for DNS, HTTPS, proxy/security, and inbound email routing.
- Resend sends outbound transactional email from `admin@kritix.co.za`.
- Koyeb Free Web Service is the recommended free Node host.
- Neon Free Postgres is the recommended free persistent database.
- Direct file/video uploads stay disabled; members submit clip URLs only.

## Required Environment Variables

Production host:

```txt
PORT=8000
HOST=0.0.0.0
DATABASE_URL=postgres://...
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=KriTix <admin@kritix.co.za>
NODE_ENV=production
```

Local development:

```txt
PORT=4748
HOST=127.0.0.1
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=KriTix <admin@kritix.co.za>
```

Never commit `.env`, `data/kritix.db`, or `data/uploads/`.

## Deployment Checklist

1. Run `npm run check`.
2. Run `npm run smoke` locally.
3. Export local SQLite data with `npm run export:sqlite`.
4. Create Neon database and save its connection string as `DATABASE_URL`.
5. Apply the production schema with `npm run db:apply`; this command does not print database secrets.
6. Import the exported local data only after reviewing the JSON export for private/test rows.
7. Add production environment variables to Koyeb.
8. Deploy with `npm start`.
9. Run smoke test against production with `SMOKE_BASE_URL=https://kritix.co.za`.
9. Test signup, login, owner/admin, members, URL upload, moderation, and Resend emails.
10. Move Cloudflare root and `www` routes from the temporary preview to production.
11. Keep the Cloudflare preview until production passes all tests.

## Important Constraints

- The current app uses SQLite locally. Production needs Postgres before it can be safely hosted on a free stateless Node service.
- Cloudflare Workers cannot run this Node server as-is.
- Koyeb free hosting may sleep after inactivity; that is acceptable for early launch.
- Neon Free storage should be enough because uploads are URLs, not stored videos.
