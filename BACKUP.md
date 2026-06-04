# KriTix Backup Notes

Last reviewed: 2026-06-01

## What To Back Up

- `data/kritix.db`: users, sessions, tiers, payments, uploads, comments, notifications, analytics, settings.
- `data/uploads/`: currently not used for new member uploads because direct file uploads are paused, but keep it if old test files exist.
- Core project files before large changes.

## Manual Local Backup

Run:

```bat
Backup KriTix Database.bat
```

This creates a timestamped database copy in:

```text
data\backups\
```

## When To Back Up

- Before public launch changes.
- Before editing database schema.
- Before adding Resend, payment webhooks, or storage.
- Before any Cloudflare production deployment replacing the current build.

## Restore Note

Stop the local server first, then replace `data\kritix.db` with the chosen backup copy. Keep the old file renamed until the restored site is confirmed working.
