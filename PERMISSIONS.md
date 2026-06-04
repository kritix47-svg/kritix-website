# KriTix Permissions Map

This file defines the current access model for the KriTix website. Update it whenever roles, tiers, protected pages, uploads, comments, payments, or admin tools change.

## Public Access

Public visitors can view the public homepage experience:

- Home
- Store
- Creator Picks
- Clips
- Bio
- Support tiers
- Discord section
- Blog
- Privacy and safety rules
- Footer/contact/social links
- Signup and login forms

Public visitors cannot enter protected standalone pages.

## Tiers

| Tier | Price | Website Access | Upload Limit |
| --- | --- | --- | --- |
| Spawn | Free | Members page after signup/login | None yet |
| Loadout | $1 | Members, Groups, File Share | 2 approved uploads per week |
| Killstreak | $5 | Members, Groups, File Share, Forum, Discounts | 5 approved uploads per week |
| Prestige | $10 | All member tier pages and priority profile features | 10 approved uploads per week |

## Roles

| Role | Purpose | Can Manage Tiers/Roles | Can Moderate Content | Can Access Admin |
| --- | --- | --- | --- | --- |
| Member | Normal signed-in community user | No | No | No |
| Moderator | Content safety helper | No | Yes | No |
| Admin | Member and tier manager | Yes, except protected owner downgrade | Yes | Yes |
| Owner | Site owner | Yes | Yes | Yes |

## Protected Pages

| Page | Required Access |
| --- | --- |
| `members.html` | Spawn or above |
| `groups.html` | Loadout or above |
| `file-share.html` | Loadout or above |
| `forum.html` | Killstreak or above |
| `moderation.html` | Moderator, Admin, or Owner role |
| `admin.html` | Admin or Owner role |

Admin and Owner roles bypass tier page limits because they need to inspect the site.

The member profile endpoint `/api/profile` requires Spawn or above and returns only the signed-in user's own profile, stats, and upload history.

## Owner Protection

The account using `kritix47@gmail.com` is protected:

- It is forced back to `owner` on server startup.
- It is forced back to `owner` on login if changed.
- The admin API blocks downgrading this account away from owner.
- The admin UI disables the role selector for this account.

## Current Gaps

- View-as mode is now a visual/admin helper, not a true server-side impersonation system.
- URL upload requests, comments, and reactions save to the database. Direct member file uploads are paused until storage is deliberately added.
- Audit logs are saved and visible in Admin.
- Email verification, 2FA, password reset, and rate limiting now exist as local prototypes.
- Production email delivery is prepared for Resend through `RESEND_API_KEY`; without that key, notifications stay in the local dev queue.
