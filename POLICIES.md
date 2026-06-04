# KriTix Website Policy Draft

This is a working policy draft for the KriTix website and Discord community. It is not final legal advice. Before public launch, convert it into proper Privacy Policy, Terms, Community Rules, Upload Terms, and Cookie Policy pages.

## 1. Public And Private Areas

Public visitors can view the homepage, store links, public clips, bio, Discord invite, blog/news, and rules. Member-only areas can include Members, Groups, File Share, Forum, Discounts, Prestige profile features, and any tier-specific pages.

## 2. Consent For Uploads

Clip uploads require the uploader to confirm that they own the clip or have permission to upload it. Website display consent is required before a clip appears on the site. Social repost consent is separate and optional.

## 3. Comments, Reactions, And Votes

Comments, reactions, and votes are not manually approved by default. The community filter blocks severe hateful, racist, threatening, or abusive terms. Casual swearing is allowed in normal community context.

## 4. Account Security

Member accounts should use email verification, strong passwords, hidden email/phone details, rate limiting, and optional 2FA. Discord ID can be collected only if members want website badges or Discord role matching.

## 5. Notifications And Marketing

Service emails are required for account, safety, upload, payment, and tier notices. Marketing emails are optional, must include an unsubscribe path, and member data must never be sold.

Public contact can use `admin@kritix.co.za`, routed through Cloudflare Email Routing to the private owner inbox. Automated service emails are prepared for a transactional sender such as Resend and fall back to the local dev queue until a sender key is configured.

Analytics and marketing tracking should only run after a visitor chooses those consent options. Necessary cookies may be used to keep login, security, and site preferences working.

Manual social/platform stats entered by the owner are for private creator reporting. API imports from YouTube, TikTok, Meta, Twitch, or other platforms should only be added after reviewing each platform's terms, permissions, and token-storage requirements.

Notification events planned for backend integration:

- New member signup.
- Tier purchase or payment proof.
- Upload request.
- Approved upload.
- Comment, like, reaction, vote, or share.
- Safety or copyright report.

## 6. Data Control

Collect the minimum data needed to run the community. Members should be able to request account deletion, public profile removal, clip removal, and a copy of the data linked to their account.

## 7. Profile Privacy

Public member profiles should only show approved public details such as gamertag, tier badge, connected platform badges, approved uploads, and public community activity. Do not publicly show email, phone number, payment details, private admin notes, or private support messages.

## 8. Payments And Tiers

PayPal and StreamLabs can be used temporarily for support links. The website should not store card details. Tier access should be assigned after verified payment proof or payment webhook confirmation. A proper membership/payment platform is recommended before launch.

## 8A. Ads And Affiliate Links

KriTix merch should stay separate from affiliate picks and ad slots. Affiliate links should be labelled clearly when they are used. Sponsored placements should only be labelled sponsored when there is a real sponsor arrangement. Broad ad networks should wait until cookie consent, privacy policy, and final launch content are ready.

## 9. Copyright And Takedowns

Members must own or have permission for uploaded clips. KriTix can remove uploads for copyright complaints, privacy concerns, community rule violations, or brand safety reasons. Members can request removal of their own content.

## 10. Admin Security

Admin tools should use strong login, 2FA, role-based access, audit logs, backups, and private admin-only moderation notes. Admin access should be limited to trusted people only.

Current local prototype status:

- Role and tier gates are active.
- Audit logs are active.
- Rate limits are active.
- Email verification, password reset, and email-code 2FA exist as token flows and can send through Resend once configured.
- Direct member file uploads are paused. URL submissions remain the launch-prep upload method.
- File scanning, backups, and legal review are still required before launch.

## Launch Checklist

- Add real Privacy Policy page.
- Add real Terms page.
- Add Cookie Policy if analytics, tracking pixels, ads, or embedded third-party widgets are used.
- Add Upload Terms with consent wording.
- Add community reporting flow.
- Configure the production transactional email sender.
- Add payment webhooks or membership platform.
- Add admin 2FA and audit logs.
- Keep local dev token exposure disabled in production sender mode.
