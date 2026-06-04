const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { Readable } = require("stream");
const { createDatabase } = require("./database");

const root = __dirname;

function loadEnvFile(filePath = path.join(root, ".env")) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const separator = trimmed.indexOf("=");
    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile();

const port = Number(process.env.PORT || 4748);
const host = process.env.HOST || "127.0.0.1";
const isProduction = process.env.NODE_ENV === "production";
const dataDir = path.join(root, "data");
const dbPath = path.join(dataDir, "kritix.db");
const uploadStorageDir = path.join(dataDir, "uploads");
const ownerEmail = "kritix47@gmail.com";
const publicContactEmail = "admin@kritix.co.za";
const resendApiKey = process.env.RESEND_API_KEY || "";
const resendFromEmail = process.env.RESEND_FROM_EMAIL || `KriTix <${publicContactEmail}>`;

fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(uploadStorageDir, { recursive: true });

let db;

const sqliteSchema = `
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    gamertag TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    discord TEXT,
    support_platform TEXT,
    marketing_consent INTEGER NOT NULL DEFAULT 0,
    tier TEXT NOT NULL DEFAULT 'Spawn',
    role TEXT NOT NULL DEFAULT 'member',
    support_total REAL NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    provider TEXT NOT NULL,
    amount REAL NOT NULL DEFAULT 0,
    tier TEXT,
    status TEXT NOT NULL DEFAULT 'pending_manual_review',
    reference TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS uploads (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    filename TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending_review',
    website_consent INTEGER NOT NULL DEFAULT 0,
    social_consent INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'published',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    email_to TEXT NOT NULL,
    payload TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'queued',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY,
    actor_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    payload TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reactions (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    reaction TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(user_id, target_type, target_id, reaction)
  );

  CREATE TABLE IF NOT EXISTS shares (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    platform TEXT NOT NULL DEFAULT 'web',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS auth_tokens (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    token_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS analytics_events (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    event_name TEXT NOT NULL,
    page_path TEXT,
    target_type TEXT,
    target_label TEXT,
    target_url TEXT,
    metadata TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS social_stats (
    id TEXT PRIMARY KEY,
    platform TEXT NOT NULL,
    mode TEXT NOT NULL DEFAULT 'manual',
    followers INTEGER NOT NULL DEFAULT 0,
    views INTEGER NOT NULL DEFAULT 0,
    engagements INTEGER NOT NULL DEFAULT 0,
    watch_time TEXT,
    best_url TEXT,
    notes TEXT,
    recorded_at TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`;

const sqliteMigrations = [
  "ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE users ADD COLUMN two_factor_enabled INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE users ADD COLUMN tier_badges TEXT",
  "ALTER TABLE uploads ADD COLUMN title TEXT",
  "ALTER TABLE uploads ADD COLUMN file_size INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE uploads ADD COLUMN mime_type TEXT",
  "ALTER TABLE uploads ADD COLUMN notes TEXT",
  "ALTER TABLE uploads ADD COLUMN stored_path TEXT",
  "ALTER TABLE uploads ADD COLUMN original_filename TEXT",
  "ALTER TABLE uploads ADD COLUMN source_type TEXT NOT NULL DEFAULT 'file'",
  "ALTER TABLE uploads ADD COLUMN source_url TEXT",
  "ALTER TABLE uploads ADD COLUMN platform TEXT",
  "ALTER TABLE uploads ADD COLUMN game TEXT",
  "ALTER TABLE notifications ADD COLUMN category TEXT NOT NULL DEFAULT 'general'",
  "ALTER TABLE notifications ADD COLUMN email_subject TEXT",
  "ALTER TABLE notifications ADD COLUMN sent_at TEXT",
  "ALTER TABLE notifications ADD COLUMN error TEXT"
];

async function initializeDatabase() {
  db = await createDatabase({ sqlitePath: dbPath });

  if (db.kind === "sqlite") {
    await db.exec("PRAGMA foreign_keys = ON");
    await db.exec(sqliteSchema);

    for (const statement of sqliteMigrations) {
      try {
        await db.exec(statement);
      } catch (error) {
        if (!String(error.message).includes("duplicate column")) throw error;
      }
    }
  }

  await db.run("UPDATE users SET role = 'owner', updated_at = ? WHERE lower(email) = ? AND role != 'owner'", now(), ownerEmail);
}

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".md": "text/markdown; charset=utf-8"
};

const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com 'unsafe-inline'",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' https: data:",
    "media-src 'self' https:",
    "frame-src https://www.youtube-nocookie.com https://www.youtube.com",
    "connect-src 'self'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'"
  ].join("; ")
};

if (isProduction) {
  securityHeaders["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains; preload";
}

const tierRank = {
  Spawn: 1,
  Loadout: 2,
  Killstreak: 3,
  Prestige: 4
};

const roleRank = {
  member: 1,
  moderator: 2,
  admin: 3,
  owner: 4
};

const protectedPages = {
  "members.html": { tier: "Spawn", label: "Spawn", message: "Members unlock after signup/login." },
  "groups.html": { tier: "Loadout", label: "Loadout", message: "Groups unlock at Loadout and above." },
  "file-share.html": { tier: "Loadout", label: "Loadout", message: "File Share unlocks at Loadout and above." },
  "forum.html": { tier: "Killstreak", label: "Killstreak", message: "Forum unlocks at Killstreak and above." },
  "moderation.html": { role: "moderator", label: "Moderator", message: "Moderation is only for moderators, admins, and owner." },
  "admin.html": { role: "moderator", label: "Admin", message: "Manual control is only for moderators, admins, and owner." }
};

const apiRateBuckets = new Map();
const severeCommunityTerms = [
  ["n", "i", "g", "g", "e", "r"].join(""),
  ["k", "a", "f", "f", "i", "r"].join(""),
  ["c", "h", "i", "n", "k"].join(""),
  ["s", "p", "i", "c"].join(""),
  ["f", "a", "g", "g", "o", "t"].join("")
];
const blockedCommunityPatterns = [
  /\bkys\b/i,
  /\bkill\s+yourself\b/i,
  /\bgo\s+die\b/i,
  /\bwhite\s+power\b/i,
  /\bheil\s+hitler\b/i
];

const socialPlatforms = [
  "YouTube",
  "TikTok",
  "Facebook",
  "Instagram",
  "X",
  "Twitch",
  "Kick",
  "Rumble",
  "Discord",
  "Website"
];
const socialModes = new Set(["manual", "api_pending", "connected", "disabled"]);
const allowedClipHosts = [
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "twitch.tv",
  "kick.com",
  "facebook.com",
  "fb.watch",
  "instagram.com",
  "x.com",
  "twitter.com",
  "rumble.com"
];

function now() {
  return new Date().toISOString();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[character]));
}

function isProtectedOwnerEmail(email) {
  return String(email || "").trim().toLowerCase() === ownerEmail;
}

function containsBlockedLanguage(value) {
  const normalized = String(value || "")
    .toLowerCase()
    .replace(/[@4]/g, "a")
    .replace(/[!1|]/g, "i")
    .replace(/0/g, "o")
    .replace(/[^a-z0-9]+/g, " ");
  const tokens = normalized.split(" ").filter(Boolean);
  return blockedCommunityPatterns.some((pattern) => pattern.test(normalized))
    || severeCommunityTerms.some((term) => tokens.includes(term));
}

function isUniqueConstraintError(error) {
  return error?.code === "23505" || /\b(unique|duplicate)\b/i.test(String(error?.message || error));
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, expected] = String(stored || "").split(":");
  if (!salt || !expected) return false;
  const actual = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(Buffer.from(expected, "hex"), actual);
}

function hashSessionToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function parseCookies(request) {
  return Object.fromEntries(String(request.headers.cookie || "")
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const index = part.indexOf("=");
      return [part.slice(0, index), decodeURIComponent(part.slice(index + 1))];
    }));
}

function sendJson(response, statusCode, body, headers = {}) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...securityHeaders,
    ...headers
  });
  response.end(JSON.stringify(body));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        request.destroy();
        reject(new Error("Request body too large"));
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    request.on("error", reject);
  });
}

async function readMultipartForm(request) {
  const webRequest = new Request("http://localhost/upload", {
    method: request.method,
    headers: request.headers,
    body: Readable.toWeb(request),
    duplex: "half"
  });
  return await webRequest.formData();
}

function safeUploadExtension(filename) {
  const ext = path.extname(String(filename || "")).toLowerCase();
  return [".mp4", ".mov", ".webm"].includes(ext) ? ext : "";
}

function normalizeClipUrl(value) {
  const raw = String(value || "").trim();
  if (raw.length < 8 || raw.length > 2048) return null;
  try {
    const parsed = new URL(raw);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    if (parsed.username || parsed.password) return null;
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const allowed = allowedClipHosts.some((allowedHost) => host === allowedHost || host.endsWith(`.${allowedHost}`));
    if (!allowed) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function inferClipPlatform(sourceUrl, platform = "") {
  const explicit = String(platform || "").trim().slice(0, 40);
  if (explicit) return explicit;
  try {
    const host = new URL(sourceUrl).hostname.replace(/^www\./, "").toLowerCase();
    if (host.includes("youtube") || host.includes("youtu.be")) return "YouTube";
    if (host.includes("tiktok")) return "TikTok";
    if (host.includes("twitch")) return "Twitch";
    if (host.includes("kick")) return "Kick";
    if (host.includes("facebook") || host.includes("fb.watch")) return "Facebook";
    if (host.includes("instagram")) return "Instagram";
    if (host.includes("x.com") || host.includes("twitter")) return "X";
    if (host.includes("rumble")) return "Rumble";
    return host;
  } catch {
    return "Clip URL";
  }
}

async function writeUploadedFile(file, uploadId, ext) {
  const storedName = `${uploadId}${ext}`;
  const storedPath = path.join(uploadStorageDir, storedName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.promises.writeFile(storedPath, buffer, { flag: "wx" });
  return storedPath;
}

function rejectUnsupportedApiMethod(request, response, allowedMethods) {
  if (allowedMethods.includes(request.method)) return false;
  sendJson(response, 405, { error: "Method not allowed." }, { Allow: allowedMethods.join(", ") });
  return true;
}

function publicUser(user) {
  if (!user) return null;
  const tierBadges = parseTierBadges(user.tier_badges, user.tier);
  return {
    id: user.id,
    gamertag: user.gamertag,
    email: user.email,
    discord: user.discord,
    supportPlatform: user.support_platform,
    marketingConsent: Boolean(user.marketing_consent),
    emailVerified: Boolean(user.email_verified),
    twoFactorEnabled: Boolean(user.two_factor_enabled),
    tier: user.tier,
    tierBadges,
    role: user.role,
    supportTotal: user.support_total,
    createdAt: user.created_at
  };
}

function parseTierBadges(value, fallbackTier = "Spawn") {
  const allowed = ["Spawn", "Loadout", "Killstreak", "Prestige"];
  let parsed = [];
  try {
    parsed = Array.isArray(JSON.parse(value || "[]")) ? JSON.parse(value || "[]") : [];
  } catch {
    parsed = [];
  }
  const normalized = parsed.filter((tier, index) => allowed.includes(tier) && parsed.indexOf(tier) === index);
  if (!normalized.length && allowed.includes(fallbackTier)) normalized.push(fallbackTier);
  return normalized;
}

function tierBadgesWith(existingValue, currentTier, newTier) {
  const badges = parseTierBadges(existingValue, currentTier);
  if (newTier && tierRank[newTier] && !badges.includes(newTier)) badges.push(newTier);
  return JSON.stringify(badges);
}

function hasTier(user, requiredTier) {
  if (!requiredTier) return true;
  if (!user) return false;
  if (["admin", "owner"].includes(user.role)) return true;
  return (tierRank[user.tier] || 0) >= tierRank[requiredTier];
}

async function requireTier(request, response, requiredTier) {
  const user = await getCurrentUser(request);
  if (!user) {
    sendJson(response, 401, { error: "Log in first." });
    return null;
  }
  if (!hasTier(user, requiredTier)) {
    sendJson(response, 403, { error: `${requiredTier} access required.` });
    return null;
  }
  return user;
}

function rateLimitKey(request) {
  return `${request.socket.remoteAddress || "local"}:${request.url.split("?")[0]}`;
}

function checkRateLimit(request, response, limit = 60, windowMs = 60_000) {
  const key = rateLimitKey(request);
  const currentTime = Date.now();
  const bucket = apiRateBuckets.get(key) || { count: 0, resetAt: currentTime + windowMs };
  if (bucket.resetAt <= currentTime) {
    bucket.count = 0;
    bucket.resetAt = currentTime + windowMs;
  }
  bucket.count += 1;
  apiRateBuckets.set(key, bucket);
  if (bucket.count > limit) {
    sendJson(response, 429, { error: "Too many requests. Slow down and try again." }, {
      "Retry-After": String(Math.ceil((bucket.resetAt - currentTime) / 1000))
    });
    return true;
  }
  return false;
}

function apiRateLimitFor(request, pathname) {
  if (pathname === "/api/login" || pathname === "/api/signup") {
    return { limit: 5, windowMs: 60_000 };
  }
  if (pathname === "/api/request-password-reset" || pathname === "/api/reset-password" || pathname === "/api/request-email-verification" || pathname === "/api/2fa/login") {
    return { limit: 4, windowMs: 60_000 };
  }
  if (pathname === "/api/2fa") {
    return { limit: 6, windowMs: 60_000 };
  }
  if (pathname === "/api/uploads" && request.method === "POST") {
    return { limit: 6, windowMs: 60_000 };
  }
  if (pathname.startsWith("/api/moderation/")) {
    return { limit: 45, windowMs: 60_000 };
  }
  if (pathname.startsWith("/api/admin/")) {
    return { limit: 60, windowMs: 60_000 };
  }
  return { limit: 90, windowMs: 60_000 };
}

async function createAuthToken(userId, type, minutes = 30) {
  const token = crypto.randomBytes(24).toString("hex");
  await db.run(`
    INSERT INTO auth_tokens (id, user_id, type, token_hash, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `, crypto.randomUUID(),
    userId,
    type,
    hashSessionToken(token),
    new Date(Date.now() + minutes * 60 * 1000).toISOString(),
    now());
  return token;
}

async function consumeAuthToken(type, token) {
  const tokenHash = hashSessionToken(String(token || ""));
  const row = await db.get(`
    SELECT auth_tokens.*, users.email
    FROM auth_tokens
    JOIN users ON users.id = auth_tokens.user_id
    WHERE auth_tokens.type = ? AND auth_tokens.token_hash = ? AND auth_tokens.used_at IS NULL AND auth_tokens.expires_at > ?
  `, type, tokenHash, now());
  if (!row) return null;
  await db.run("UPDATE auth_tokens SET used_at = ? WHERE id = ?", now(), row.id);
  return row;
}

async function getCurrentUser(request) {
  const token = parseCookies(request).kritix_session;
  if (!token) return null;
  const sessionId = hashSessionToken(token);
  const row = await db.get(`
    SELECT users.*
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.id = ? AND sessions.expires_at > ?
  `, sessionId, now());
  return row || null;
}

function isAdminUser(user) {
  return Boolean(user && ["admin", "owner"].includes(user.role));
}

function isModeratorUser(user) {
  return Boolean(user && ["moderator", "admin", "owner"].includes(user.role));
}

async function requireAdmin(request, response) {
  const user = await getCurrentUser(request);
  if (!user) {
    sendJson(response, 401, { error: "Log in first." });
    return null;
  }
  if (!isAdminUser(user)) {
    sendJson(response, 403, { error: "Admin access required." });
    return null;
  }
  return user;
}

async function requireModerator(request, response) {
  const user = await getCurrentUser(request);
  if (!user) {
    sendJson(response, 401, { error: "Log in first." });
    return null;
  }
  if (!isModeratorUser(user)) {
    sendJson(response, 403, { error: "Moderator access required." });
    return null;
  }
  return user;
}

async function requireOwner(request, response) {
  const user = await getCurrentUser(request);
  if (!user) {
    sendJson(response, 401, { error: "Log in first." });
    return null;
  }
  if (user.role !== "owner") {
    sendJson(response, 403, { error: "Owner access required." });
    return null;
  }
  return user;
}

async function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const sessionId = hashSessionToken(token);
  const createdAt = now();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await db.run("INSERT INTO sessions (id, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)", sessionId, userId, expiresAt, createdAt);
  return token;
}

function isEmailSenderConfigured() {
  return Boolean(resendApiKey);
}

function notificationMeta(type, payload = {}) {
  const actor = payload.gamertag || payload.user || payload.email || "KriTix";
  const map = {
    "new-member": { category: "account", subject: `New KriTix member: ${actor}`, important: true },
    "upload-request": { category: "upload", subject: "New KriTix upload request", important: true },
    "upload-url-request": { category: "upload", subject: "New KriTix URL upload request", important: true },
    "email-verification": { category: "security", subject: "Verify your KriTix account email", important: true },
    "password-reset": { category: "security", subject: "Reset your KriTix account password", important: true },
    "two-factor-login": { category: "security", subject: "Your KriTix 2FA login code", important: true },
    "payment-recorded": { category: "revenue", subject: "KriTix payment recorded", important: true },
    "tier-payment-link-opened": { category: "revenue", subject: "KriTix supporter opened a payment link", important: true },
    "admin-user-update": { category: "account", subject: "KriTix member access updated", important: true },
    "moderation-upload-update": { category: "moderation", subject: "KriTix upload moderation update", important: true },
    "moderation-upload-delete": { category: "moderation", subject: "KriTix upload deleted", important: true },
    "moderation-comment-update": { category: "moderation", subject: "KriTix comment moderation update", important: true },
    "comment-created": { category: "community", subject: "KriTix comment recorded", important: false },
    "reaction-created": { category: "community", subject: "KriTix reaction recorded", important: false },
    "member-post": { category: "community", subject: "KriTix forum post recorded", important: false }
  };
  return map[type] || { category: "general", subject: `KriTix notification: ${type}`, important: false };
}

function notificationText(type, payload = {}) {
  const rows = Object.entries(payload)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `${key}: ${typeof value === "object" ? JSON.stringify(value) : value}`);
  if (type === "email-verification") {
    return `Use this token to verify your KriTix account email:\n\n${payload.token}\n\nIf you did not request this, ignore this email.`;
  }
  if (type === "password-reset") {
    return `Use this token to reset your KriTix account password:\n\n${payload.token}\n\nIf you did not request this, ignore this email.`;
  }
  if (type === "two-factor-login") {
    return `Your KriTix email-code 2FA login token is:\n\n${payload.token}\n\nThis token expires soon.`;
  }
  return `KriTix notification: ${type}\n\n${rows.join("\n") || "No extra details."}`;
}

async function sendNotificationEmail(notificationId) {
  const notification = await db.get("SELECT * FROM notifications WHERE id = ?", notificationId);
  if (!notification || !isEmailSenderConfigured()) return;
  const payload = JSON.parse(notification.payload || "{}");
  const emailPayload = {
    from: resendFromEmail,
    to: notification.email_to,
    subject: notification.email_subject || notificationMeta(notification.type, payload).subject,
    text: notificationText(notification.type, payload)
  };

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(emailPayload)
    });
    const result = await resendResponse.json().catch(() => ({}));
    if (!resendResponse.ok) {
      throw new Error(result.message || `Resend failed with ${resendResponse.status}`);
    }
    await db.run("UPDATE notifications SET status = 'sent', sent_at = ?, error = NULL WHERE id = ?", now(), notificationId);
  } catch (error) {
    await db.run("UPDATE notifications SET status = 'failed', error = ? WHERE id = ?", String(error.message || error), notificationId);
  }
}

async function queueNotification(type, payload = {}, options = {}) {
  const meta = notificationMeta(type, payload);
  const emailTo = options.emailTo || (["security"].includes(meta.category) ? payload.user : ownerEmail) || ownerEmail;
  const shouldEmail = Boolean(options.forceEmail || meta.important);
  const status = shouldEmail
    ? isEmailSenderConfigured() ? "queued" : "dev_queued"
    : "recorded";
  const id = crypto.randomUUID();
  await db.run(`
    INSERT INTO notifications (id, type, email_to, payload, status, category, email_subject, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `, id, type, emailTo, JSON.stringify(payload), status, meta.category, options.subject || meta.subject, now());
  if (status === "queued") {
    sendNotificationEmail(id).catch(async (error) => {
      await db.run("UPDATE notifications SET status = 'failed', error = ? WHERE id = ?", String(error.message || error), id);
    });
  }
  return { id, status, emailTo, senderConfigured: isEmailSenderConfigured(), category: meta.category };
}

async function logAudit(actorUserId, action, payload = {}) {
  await db.run("INSERT INTO audit_logs (id, actor_user_id, action, payload, created_at) VALUES (?, ?, ?, ?, ?)", crypto.randomUUID(), actorUserId || null, action, JSON.stringify(payload), now());
}

async function getSiteSetting(key, fallback = "") {
  const row = await db.get("SELECT value FROM site_settings WHERE key = ?", key);
  return row ? row.value : fallback;
}

async function setSiteSetting(key, value) {
  await db.run(`
    INSERT INTO site_settings (key, value, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
  `, key, String(value ?? ""), now());
}

async function getOwnerSettingsPayload() {
  return {
    analyticsEnabled: await getSiteSetting("analytics_enabled", "true") === "true",
    googleAnalyticsEnabled: await getSiteSetting("google_analytics_enabled", "false") === "true",
    ga4MeasurementId: await getSiteSetting("ga4_measurement_id", ""),
    searchConsoleStatus: await getSiteSetting("search_console_status", "Not connected"),
    adsEnabled: await getSiteSetting("ads_enabled", "false") === "true",
    adsensePublisherId: await getSiteSetting("adsense_publisher_id", ""),
    affiliateDisclosureEnabled: await getSiteSetting("affiliate_disclosure_enabled", "true") === "true"
  };
}

function normalizeAnalyticsValue(value, maxLength = 180) {
  return String(value || "").trim().slice(0, maxLength);
}

function normalizePositiveInteger(value) {
  const number = Number(value || 0);
  if (!Number.isFinite(number) || number < 0) return 0;
  return Math.round(number);
}

function normalizeExternalUrl(value) {
  const url = normalizeAnalyticsValue(value, 500);
  if (!url) return "";
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

function normalizeStatDate(value) {
  if (!value) return now();
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString();
}

function socialStatPayload(row) {
  return {
    id: row.id,
    platform: row.platform,
    mode: row.mode,
    followers: row.followers,
    views: row.views,
    engagements: row.engagements,
    watchTime: row.watch_time || "",
    bestUrl: row.best_url || "",
    notes: row.notes || "",
    recordedAt: row.recorded_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

async function createAnalyticsEvent(request, response) {
  if (await getSiteSetting("analytics_enabled", "true") !== "true") {
    sendJson(response, 202, { ok: true, disabled: true });
    return;
  }

  const body = await readJson(request);
  const allowedEvents = new Set([
    "page_view",
    "outbound_click",
    "internal_click",
    "support_intent",
    "store_intent",
    "social_intent",
    "discord_intent",
    "signup_intent"
  ]);
  const eventName = normalizeAnalyticsValue(body.eventName || body.event, 60);

  if (!allowedEvents.has(eventName)) {
    sendJson(response, 400, { error: "Invalid analytics event." });
    return;
  }

  const metadata = body.metadata && typeof body.metadata === "object" && !Array.isArray(body.metadata)
    ? body.metadata
    : {};
  const safeMetadata = {};
  for (const [key, value] of Object.entries(metadata).slice(0, 20)) {
    safeMetadata[normalizeAnalyticsValue(key, 40)] = normalizeAnalyticsValue(value, 160);
  }

  const currentUser = await getCurrentUser(request);
  await db.run(`
    INSERT INTO analytics_events (id, user_id, event_name, page_path, target_type, target_label, target_url, metadata, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, crypto.randomUUID(),
    currentUser?.id || null,
    eventName,
    normalizeAnalyticsValue(body.pagePath, 220),
    normalizeAnalyticsValue(body.targetType, 80),
    normalizeAnalyticsValue(body.targetLabel, 140),
    normalizeAnalyticsValue(body.targetUrl, 260),
    JSON.stringify(safeMetadata),
    now());

  sendJson(response, 201, { ok: true });
}

function setSessionCookie(token) {
  const secure = isProduction ? "; Secure" : "";
  return `kritix_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${7 * 24 * 60 * 60}${secure}`;
}

function clearSessionCookie() {
  const secure = isProduction ? "; Secure" : "";
  return `kritix_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`;
}

function canAccessPage(user, rule) {
  if (!rule) return true;
  if (!user) return false;
  if (rule.role && (roleRank[user.role] || 0) < roleRank[rule.role]) return false;
  if (rule.tier && !["admin", "owner"].includes(user.role) && (tierRank[user.tier] || 0) < tierRank[rule.tier]) return false;
  return true;
}

function sendLockedPage(response, rule, user) {
  const signedInCopy = user
    ? `Signed in as ${escapeHtml(user.gamertag)}. Current access: ${escapeHtml(user.tier)} / ${escapeHtml(user.role)}.`
    : "You are not signed in on this local address.";
  const actionCopy = user ? "View tiers" : "Sign in";
  const actionHref = user ? "support.html" : "index.html#join";
  const secondaryCopy = user ? "Members" : "Home";
  const secondaryHref = user ? "members.html" : "index.html#home";
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>KriTix | Access Locked</title>
    <link rel="icon" type="image/png" href="assets/favicon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <canvas id="particle-field" aria-hidden="true"></canvas>
    <div class="scanlines" aria-hidden="true"></div>
    <header class="site-header" data-header>
      <a class="brand" href="index.html#home" aria-label="KriTix home">
        <img class="brand-mark" src="assets/brand/logo/kritix-logo-white.png" data-dark-src="assets/brand/logo/kritix-logo-white.png" data-light-src="assets/brand/logo/kritix-logo-black.png" alt="">
        <img class="brand-wordmark" src="assets/brand/name/kritix-name-white.png" data-dark-src="assets/brand/name/kritix-name-white.png" data-light-src="assets/brand/name/kritix-name-black.png" alt="KriTix">
      </a>
      <nav class="site-nav" data-nav><a href="index.html#home">Home</a><a href="support.html">Support</a><a href="index.html#join">Sign In</a></nav>
    </header>
    <main>
      <section class="section page-hero access-denied-page">
        <p class="eyebrow">A C C E S S</p>
        <h1>Access locked.</h1>
        <p class="hero-copy">${rule.message}</p>
        <div class="access-denied-card page-panel">
          <h2>${rule.label}</h2>
          <p>${signedInCopy}</p>
          <div class="hero-actions">
            <a class="button primary" href="${actionHref}">${actionCopy}</a>
            <a class="button ghost" href="${secondaryHref}">${secondaryCopy}</a>
          </div>
        </div>
      </section>
    </main>
    <script src="script.js"></script>
  </body>
</html>`;
  response.writeHead(403, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    ...securityHeaders
  });
  response.end(html);
}

async function handleSignup(request, response) {
  const body = await readJson(request);
  const gamertag = String(body.gamertag || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const discord = String(body.discord || "").trim();
  const supportPlatform = String(body.supportPlatform || "").trim();

  if (!gamertag || !email || !password) {
    sendJson(response, 400, { error: "Gamertag, email, and password are required." });
    return;
  }
  if (!body.rulesConsent) {
    sendJson(response, 400, { error: "Rules consent is required." });
    return;
  }
  if (password.length < 8) {
    sendJson(response, 400, { error: "Password must be at least 8 characters." });
    return;
  }

  const id = crypto.randomUUID();
  const createdAt = now();
  try {
    await db.run(`
      INSERT INTO users (id, gamertag, email, password_hash, discord, support_platform, marketing_consent, tier, role, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, id,
      gamertag,
      email,
      hashPassword(password),
      discord || null,
      supportPlatform || null,
      body.marketingConsent ? 1 : 0,
      isProtectedOwnerEmail(email) ? "Prestige" : "Spawn",
      isProtectedOwnerEmail(email) ? "owner" : "member",
      createdAt,
      createdAt);
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      sendJson(response, 409, { error: "That email is already registered. Log in instead." });
      return;
    }
    throw error;
  }

  const token = await createSession(id);
  const user = await db.get("SELECT * FROM users WHERE id = ?", id);
  await queueNotification("new-member", { id, gamertag, email, supportPlatform, discord });
  await logAudit(id, "member.signup", { email, gamertag });
  sendJson(response, 201, { user: publicUser(user), message: "Spawn account created. Welcome to the KriTix hub." }, {
    "Set-Cookie": setSessionCookie(token)
  });
}

async function handleLogin(request, response) {
  const body = await readJson(request);
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  let user = await db.get("SELECT * FROM users WHERE email = ?", email);

  if (!user || !verifyPassword(password, user.password_hash)) {
    sendJson(response, 401, { error: "Invalid email or password." });
    return;
  }

  if (isProtectedOwnerEmail(user.email) && user.role !== "owner") {
    await db.run("UPDATE users SET role = 'owner', updated_at = ? WHERE id = ?", now(), user.id);
    user = await db.get("SELECT * FROM users WHERE id = ?", user.id);
  }

  if (user.two_factor_enabled) {
    const twoFactorToken = await createAuthToken(user.id, "two_factor_login", 10);
    const notification = await queueNotification("two-factor-login", { user: user.email, token: twoFactorToken }, { emailTo: user.email });
    const payload = {
      needsTwoFactor: true,
      message: notification.senderConfigured
        ? "2FA token sent to your email."
        : "2FA token queued in dev mode. Email sender is not configured yet."
    };
    if (!notification.senderConfigured) payload.devToken = twoFactorToken;
    sendJson(response, 200, payload);
    return;
  }

  const token = await createSession(user.id);
  await logAudit(user.id, "member.login", { email });
  sendJson(response, 200, { user: publicUser(user), message: "Logged in." }, {
    "Set-Cookie": setSessionCookie(token)
  });
}

async function verifyTwoFactorLogin(request, response) {
  const body = await readJson(request);
  const row = await consumeAuthToken("two_factor_login", body.token);
  if (!row) {
    sendJson(response, 400, { error: "Invalid or expired 2FA token." });
    return;
  }
  const user = await db.get("SELECT * FROM users WHERE id = ?", row.user_id);
  const token = await createSession(user.id);
  await logAudit(user.id, "member.login.2fa", { email: user.email });
  sendJson(response, 200, { user: publicUser(user), message: "Logged in with 2FA." }, {
    "Set-Cookie": setSessionCookie(token)
  });
}

async function createUploadRequest(request, response) {
  const user = await requireTier(request, response, "Loadout");
  if (!user) return;
  const isMultipart = String(request.headers["content-type"] || "").toLowerCase().startsWith("multipart/form-data");
  let body = {};
  let urlSubmissions = [];

  if (isMultipart) {
    sendJson(response, 400, { error: "Direct file uploads are paused. Submit a clip URL instead." });
    return;
  } else {
    body = await readJson(request);
    if (Array.isArray(body.files) && body.files.length) {
      sendJson(response, 400, { error: "Direct file uploads are paused. Submit a clip URL instead." });
      return;
    }
    const rawSourceUrl = String(body.sourceUrl || "").trim();
    const sourceUrl = normalizeClipUrl(body.sourceUrl);
    if (rawSourceUrl && !sourceUrl) {
      sendJson(response, 400, { error: "Use a valid clip URL from YouTube, TikTok, Twitch, Kick, Facebook, Instagram, X, or Rumble." });
      return;
    }
    if (sourceUrl) {
      urlSubmissions = [{
        sourceUrl,
        title: String(body.title || "").trim(),
        platform: inferClipPlatform(sourceUrl, body.platform),
        game: String(body.game || "").trim().slice(0, 80),
        notes: String(body.notes || "").trim()
      }];
    }
  }

  const requestedCount = urlSubmissions.length;
  if (!requestedCount) {
    sendJson(response, 400, { error: "Add a clip URL before submitting." });
    return;
  }
  if (!body.ownerConsent || !body.websiteConsent) {
    sendJson(response, 400, { error: "Owner and website display consent are required." });
    return;
  }

  const maxUploads = user.tier === "Prestige" ? 10 : user.tier === "Killstreak" ? 5 : 2;
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const recentCount = Number((await db.get("SELECT COUNT(*) AS count FROM uploads WHERE user_id = ? AND created_at > ?", user.id, sevenDaysAgo)).count || 0);
  if (recentCount + requestedCount > maxUploads && !["admin", "owner"].includes(user.role)) {
    sendJson(response, 403, { error: `Your tier allows ${maxUploads} upload request${maxUploads === 1 ? "" : "s"} per week.` });
    return;
  }

  const created = [];
  for (const submission of urlSubmissions) {
    const id = crypto.randomUUID();
    const title = submission.title || `${submission.platform} clip`;
    if (title.length < 3 || title.length > 120) {
      sendJson(response, 400, { error: "Clip title must be between 3 and 120 characters." });
      return;
    }
    await db.run(`
      INSERT INTO uploads (id, user_id, filename, original_filename, title, file_size, mime_type, notes, stored_path, website_consent, social_consent, source_type, source_url, platform, game, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, id,
      user.id,
      `${submission.platform} URL`,
      submission.sourceUrl,
      title,
      0,
      "text/uri-list",
      submission.notes || null,
      null,
      1,
      body.socialConsent ? 1 : 0,
      "url",
      submission.sourceUrl,
      submission.platform,
      submission.game || null,
      now());
    created.push({ id, filename: `${submission.platform} URL`, title, sourceType: "url", sourceUrl: submission.sourceUrl, platform: submission.platform, game: submission.game || "", stored: false, size: 0 });
  }
  await logAudit(user.id, "upload.request", { count: created.length, files: created.map((file) => file.filename) });
  await queueNotification("upload-url-request", { user: user.email, count: created.length, files: created });
  sendJson(response, 201, { uploads: created, message: "Upload request saved for moderation." });
}

async function listMyUploads(request, response) {
  const user = await requireTier(request, response, "Spawn");
  if (!user) return;
  const uploads = (await db.all(`
    SELECT id, filename, title, file_size, mime_type, status, website_consent, social_consent, stored_path, source_type, source_url, platform, game, created_at
    FROM uploads
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 100
  `, user.id)).map((upload) => ({
    ...upload,
    stored: Boolean(upload.stored_path),
    sourceType: upload.source_type || "file",
    sourceUrl: upload.source_url || "",
    platform: upload.platform || "",
    game: upload.game || "",
    stored_path: undefined
  }));
  sendJson(response, 200, { uploads });
}

async function listCommunityClips(request, response) {
  const cutoff = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString();
  const clips = (await db.all(`
    SELECT uploads.id, uploads.filename, uploads.title, uploads.file_size, uploads.mime_type,
           uploads.source_type, uploads.source_url, uploads.platform, uploads.game, uploads.stored_path,
           uploads.created_at, users.gamertag,
           COALESCE(likes.like_count, 0) AS likes
    FROM uploads
    LEFT JOIN users ON users.id = uploads.user_id
    LEFT JOIN (
      SELECT target_id, COUNT(*) AS like_count
      FROM reactions
      WHERE target_type = 'upload' AND reaction = 'like'
      GROUP BY target_id
    ) likes ON likes.target_id = uploads.id
    WHERE uploads.status = 'approved'
      AND uploads.website_consent = 1
      AND (uploads.stored_path IS NOT NULL OR uploads.source_url IS NOT NULL)
      AND uploads.created_at >= ?
    ORDER BY likes DESC, uploads.created_at DESC
    LIMIT 6
  `, cutoff)).map((clip, index) => ({
    id: clip.id,
    title: clip.title || clip.filename,
    filename: clip.filename,
    fileSize: clip.file_size,
    mimeType: clip.mime_type,
    sourceType: clip.source_type || "file",
    sourceUrl: clip.source_url || "",
    platform: clip.platform || "",
    game: clip.game || "",
    member: clip.gamertag || "Community member",
    likes: Number(clip.likes || 0),
    featured: index === 0,
    mediaUrl: clip.stored_path ? `/api/uploads/${encodeURIComponent(clip.id)}/media` : "",
    createdAt: clip.created_at
  }));
  sendJson(response, 200, { clips });
}

async function serveUploadMedia(request, response, uploadId) {
  const upload = await db.get(`
    SELECT id, filename, mime_type, stored_path, status, website_consent, created_at
    FROM uploads
    WHERE id = ?
  `, uploadId);
  const cutoff = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString();
  if (!upload || upload.status !== "approved" || !upload.website_consent || !upload.stored_path || upload.created_at < cutoff) {
    response.writeHead(404, securityHeaders);
    response.end("Not found");
    return;
  }
  const resolvedPath = path.resolve(upload.stored_path);
  if (!resolvedPath.startsWith(uploadStorageDir)) {
    response.writeHead(403, securityHeaders);
    response.end("Forbidden");
    return;
  }
  fs.stat(resolvedPath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      response.writeHead(404, securityHeaders);
      response.end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": upload.mime_type || contentTypes[path.extname(upload.filename).toLowerCase()] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "private, max-age=300",
      ...securityHeaders
    });
    fs.createReadStream(resolvedPath).pipe(response);
  });
}

async function serveModerationUploadMedia(request, response, uploadId) {
  const user = await requireModerator(request, response);
  if (!user) return;

  const upload = await db.get(`
    SELECT id, filename, mime_type, stored_path
    FROM uploads
    WHERE id = ?
  `, uploadId);
  if (!upload || !upload.stored_path) {
    response.writeHead(404, securityHeaders);
    response.end("Not found");
    return;
  }

  const resolvedPath = path.resolve(upload.stored_path);
  const storageRoot = path.resolve(uploadStorageDir);
  if (!resolvedPath.startsWith(`${storageRoot}${path.sep}`)) {
    response.writeHead(403, securityHeaders);
    response.end("Forbidden");
    return;
  }

  fs.stat(resolvedPath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      response.writeHead(404, securityHeaders);
      response.end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": upload.mime_type || contentTypes[path.extname(upload.filename).toLowerCase()] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "private, no-store",
      ...securityHeaders
    });
    fs.createReadStream(resolvedPath).pipe(response);
  });
}

async function getMemberProfile(request, response) {
  const user = await requireTier(request, response, "Spawn");
  if (!user) return;
  const uploads = (await db.all(`
    SELECT id, filename, title, file_size, mime_type, status, website_consent, social_consent, stored_path, source_type, source_url, platform, game, created_at
    FROM uploads
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 20
  `, user.id)).map((upload) => ({
    id: upload.id,
    filename: upload.filename,
    title: upload.title,
    fileSize: upload.file_size,
    mimeType: upload.mime_type,
    sourceType: upload.source_type || "file",
    sourceUrl: upload.source_url || "",
    platform: upload.platform || "",
    game: upload.game || "",
    status: upload.status,
    websiteConsent: Boolean(upload.website_consent),
    socialConsent: Boolean(upload.social_consent),
    stored: Boolean(upload.stored_path),
    createdAt: upload.created_at
  }));
  const comments = Number((await db.get("SELECT COUNT(*) AS count FROM comments WHERE user_id = ?", user.id)).count || 0);
  const reactions = Number((await db.get("SELECT COUNT(*) AS count FROM reactions WHERE user_id = ?", user.id)).count || 0);
  sendJson(response, 200, {
    user: publicUser(user),
    stats: {
      uploads: uploads.length,
      comments,
      reactions
    },
    uploads
  });
}

async function updateMemberProfile(request, response) {
  const user = await requireTier(request, response, "Spawn");
  if (!user) return;

  const body = await readJson(request);
  const updates = [];
  const values = [];

  if (body.gamertag !== undefined) {
    const gamertag = String(body.gamertag || "").trim();
    if (gamertag.length < 2 || gamertag.length > 40) {
      sendJson(response, 400, { error: "Gamertag must be between 2 and 40 characters." });
      return;
    }
    updates.push("gamertag = ?");
    values.push(gamertag);
  }

  if (body.discord !== undefined) {
    const discord = String(body.discord || "").trim();
    if (discord.length > 80) {
      sendJson(response, 400, { error: "Discord detail must be 80 characters or fewer." });
      return;
    }
    updates.push("discord = ?");
    values.push(discord || null);
  }

  if (body.supportPlatform !== undefined) {
    const supportPlatform = String(body.supportPlatform || "").trim();
    if (supportPlatform.length > 60) {
      sendJson(response, 400, { error: "Support platform must be 60 characters or fewer." });
      return;
    }
    updates.push("support_platform = ?");
    values.push(supportPlatform || null);
  }

  if (body.marketingConsent !== undefined) {
    updates.push("marketing_consent = ?");
    values.push(body.marketingConsent ? 1 : 0);
  }

  if (!updates.length) {
    sendJson(response, 400, { error: "No editable profile fields were provided." });
    return;
  }

  updates.push("updated_at = ?");
  values.push(now(), user.id);
  await db.run(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`, ...values);
  const updated = await db.get("SELECT * FROM users WHERE id = ?", user.id);
  await logAudit(user.id, "profile.update", {
    fields: updates.map((field) => field.split(" ")[0]).filter((field) => field !== "updated_at")
  });
  sendJson(response, 200, { user: publicUser(updated), message: "Profile updated." });
}

async function createComment(request, response) {
  const user = await requireTier(request, response, "Killstreak");
  if (!user) return;
  const body = await readJson(request);
  const targetType = String(body.targetType || "thread").trim();
  const targetId = String(body.targetId || "general").trim();
  const commentBody = String(body.body || "").trim();
  if (commentBody.length < 2 || commentBody.length > 1200) {
    sendJson(response, 400, { error: "Comment must be between 2 and 1200 characters." });
    return;
  }
  if (containsBlockedLanguage(commentBody)) {
    sendJson(response, 400, { error: "Blocked by the community filter." });
    return;
  }
  const id = crypto.randomUUID();
  await db.run(`
    INSERT INTO comments (id, user_id, target_type, target_id, body, status, created_at)
    VALUES (?, ?, ?, ?, ?, 'published', ?)
  `, id, user.id, targetType, targetId, commentBody, now());
  await logAudit(user.id, "comment.create", { commentId: id, targetType, targetId });
  await queueNotification("comment-created", { user: user.email, targetType, targetId, commentId: id });
  sendJson(response, 201, { comment: { id, targetType, targetId, body: commentBody, status: "published", member: user.gamertag }, message: "Comment published." });
}

async function listComments(request, response, url) {
  const targetType = String(url.searchParams.get("targetType") || "thread");
  const targetId = String(url.searchParams.get("targetId") || "general");
  const comments = await db.all(`
    SELECT comments.id, comments.target_type, comments.target_id, comments.body, comments.status,
           comments.created_at, users.gamertag
    FROM comments
    LEFT JOIN users ON users.id = comments.user_id
    WHERE comments.target_type = ? AND comments.target_id = ? AND comments.status = 'published'
    ORDER BY comments.created_at DESC
    LIMIT 100
  `, targetType, targetId);
  sendJson(response, 200, { comments });
}

async function createReaction(request, response) {
  const user = await requireTier(request, response, "Loadout");
  if (!user) return;
  const body = await readJson(request);
  const targetType = String(body.targetType || "").trim();
  const targetId = String(body.targetId || "").trim();
  const reaction = String(body.reaction || "like").trim().slice(0, 24);
  if (!targetType || !targetId) {
    sendJson(response, 400, { error: "Reaction target is required." });
    return;
  }
  try {
    await db.run(`
      INSERT INTO reactions (id, user_id, target_type, target_id, reaction, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `, crypto.randomUUID(), user.id, targetType, targetId, reaction, now());
  } catch (error) {
    if (!isUniqueConstraintError(error)) throw error;
  }
  const count = Number((await db.get("SELECT COUNT(*) AS count FROM reactions WHERE target_type = ? AND target_id = ? AND reaction = ?", targetType, targetId, reaction)).count || 0);
  await logAudit(user.id, "reaction.create", { targetType, targetId, reaction });
  await queueNotification("reaction-created", { user: user.email, targetType, targetId, reaction });
  sendJson(response, 200, { reaction, count, message: "Reaction saved." });
}

async function handleLogout(request, response) {
  const token = parseCookies(request).kritix_session;
  if (token) {
    await db.run("DELETE FROM sessions WHERE id = ?", hashSessionToken(token));
  }
  sendJson(response, 200, { message: "Logged out." }, {
    "Set-Cookie": clearSessionCookie()
  });
}

async function requestEmailVerification(request, response) {
  const user = await getCurrentUser(request);
  if (!user) {
    sendJson(response, 401, { error: "Log in first." });
    return;
  }
  const token = await createAuthToken(user.id, "email_verify", 60);
  const notification = await queueNotification("email-verification", { user: user.email, token }, { emailTo: user.email });
  const payload = {
    message: notification.senderConfigured
      ? "Verification token sent to your email."
      : "Verification token queued in dev mode. Email sender is not configured yet."
  };
  if (!notification.senderConfigured) payload.devToken = token;
  sendJson(response, 200, payload);
}

async function verifyEmail(request, response) {
  const body = await readJson(request);
  const row = await consumeAuthToken("email_verify", body.token);
  if (!row) {
    sendJson(response, 400, { error: "Invalid or expired verification token." });
    return;
  }
  await db.run("UPDATE users SET email_verified = 1, updated_at = ? WHERE id = ?", now(), row.user_id);
  await logAudit(row.user_id, "email.verify", {});
  sendJson(response, 200, { message: "Email verified." });
}

async function requestPasswordReset(request, response) {
  const body = await readJson(request);
  const email = String(body.email || "").trim().toLowerCase();
  const user = await db.get("SELECT * FROM users WHERE email = ?", email);
  if (user) {
    const token = await createAuthToken(user.id, "password_reset", 30);
    await queueNotification("password-reset", { user: user.email, token }, { emailTo: user.email });
  }
  sendJson(response, 200, {
    message: isEmailSenderConfigured()
      ? "If the email exists, a password reset token was sent."
      : "If the email exists, a password reset token was queued in dev mode."
  });
}

async function resetPassword(request, response) {
  const body = await readJson(request);
  const password = String(body.password || "");
  if (password.length < 8) {
    sendJson(response, 400, { error: "Password must be at least 8 characters." });
    return;
  }
  const row = await consumeAuthToken("password_reset", body.token);
  if (!row) {
    sendJson(response, 400, { error: "Invalid or expired reset token." });
    return;
  }
  await db.run("UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?", hashPassword(password), now(), row.user_id);
  await db.run("DELETE FROM sessions WHERE user_id = ?", row.user_id);
  await logAudit(row.user_id, "password.reset", {});
  sendJson(response, 200, { message: "Password reset. Log in again." });
}

async function setTwoFactor(request, response) {
  const user = await getCurrentUser(request);
  if (!user) {
    sendJson(response, 401, { error: "Log in first." });
    return;
  }
  const body = await readJson(request);
  const enabled = body.enabled ? 1 : 0;
  await db.run("UPDATE users SET two_factor_enabled = ?, updated_at = ? WHERE id = ?", enabled, now(), user.id);
  await logAudit(user.id, enabled ? "2fa.enable" : "2fa.disable", {});
  sendJson(response, 200, { message: enabled ? "Email-code 2FA enabled." : "2FA disabled." });
}

async function listAdminUsers(request, response) {
  const actor = await requireModerator(request, response);
  if (!actor) return;

  const users = (await db.all(`
    SELECT id, gamertag, email, discord, support_platform, marketing_consent, tier, tier_badges, role, support_total, created_at, updated_at
    FROM users
    ORDER BY created_at DESC
  `)).map(publicUser);
  sendJson(response, 200, { users, actor: publicUser(actor) });
}

async function updateAdminUser(request, response, userId) {
  const actor = await requireModerator(request, response);
  if (!actor) return;

  const body = await readJson(request);
  const target = await db.get("SELECT * FROM users WHERE id = ?", userId);
  if (!target) {
    sendJson(response, 404, { error: "User not found." });
    return;
  }

  const allowedTiers = ["Spawn", "Loadout", "Killstreak", "Prestige"];
  const allowedRoles = ["member", "moderator", "admin", "owner"];
  const updates = [];
  const values = [];

  if (body.tier !== undefined) {
    if (!allowedTiers.includes(body.tier)) {
      sendJson(response, 400, { error: "Invalid tier." });
      return;
    }
    updates.push("tier = ?");
    values.push(body.tier);
  }

  if (body.tierBadges !== undefined) {
    const tierBadges = Array.isArray(body.tierBadges) ? body.tierBadges : [];
    const normalizedBadges = tierBadges.filter((tier, index) => allowedTiers.includes(tier) && tierBadges.indexOf(tier) === index);
    const fallbackTier = body.tier !== undefined ? body.tier : target.tier;
    if (!normalizedBadges.length && allowedTiers.includes(fallbackTier)) normalizedBadges.push(fallbackTier);
    updates.push("tier_badges = ?");
    values.push(JSON.stringify(normalizedBadges));
  }

  if (body.role !== undefined) {
    if (actor.role !== "owner" && body.role === target.role) {
      // Non-owner admins/moderators can save tier changes without changing roles.
    } else if (actor.role !== "owner") {
      sendJson(response, 403, { error: "Only owner can change roles." });
      return;
    } else if (isProtectedOwnerEmail(target.email) && body.role !== "owner") {
      sendJson(response, 403, { error: "The KriTix owner account cannot be downgraded." });
      return;
    } else if (!allowedRoles.includes(body.role)) {
      sendJson(response, 400, { error: "Invalid role." });
      return;
    }
    if (actor.role === "owner" && body.role !== target.role) {
      updates.push("role = ?");
      values.push(body.role);
    }
  }

  if (!updates.length) {
    sendJson(response, 400, { error: "No changes provided." });
    return;
  }

  updates.push("updated_at = ?");
  values.push(now(), userId);
  await db.run(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`, ...values);
  const updated = await db.get("SELECT * FROM users WHERE id = ?", userId);
  await logAudit(actor.id, "admin.user.update", {
    targetUserId: userId,
    tier: body.tier,
    tierBadges: body.tierBadges,
    role: body.role
  });
  await queueNotification("admin-user-update", {
    actor: actor.email,
    target: updated.email,
    tier: updated.tier,
    tierBadges: parseTierBadges(updated.tier_badges, updated.tier),
    role: updated.role
  });
  sendJson(response, 200, { user: publicUser(updated), message: "User updated." });
}

async function listAuditLogs(request, response) {
  const actor = await requireModerator(request, response);
  if (!actor) return;
  const logs = (await db.all(`
    SELECT audit_logs.id, audit_logs.action, audit_logs.payload, audit_logs.created_at,
           users.gamertag, users.email
    FROM audit_logs
    LEFT JOIN users ON users.id = audit_logs.actor_user_id
    ORDER BY audit_logs.created_at DESC
    LIMIT 200
  `)).map((log) => ({
    id: log.id,
    action: log.action,
    payload: JSON.parse(log.payload || "{}"),
    createdAt: log.created_at,
    actor: log.gamertag || "System",
    email: log.email || ""
  }));
  sendJson(response, 200, { logs });
}

async function listAdminPayments(request, response) {
  const actor = await requireAdmin(request, response);
  if (!actor) return;
  const payments = (await db.all(`
    SELECT payments.id, payments.user_id, payments.provider, payments.amount, payments.tier,
           payments.status, payments.reference, payments.created_at,
           users.gamertag, users.email
    FROM payments
    LEFT JOIN users ON users.id = payments.user_id
    ORDER BY payments.created_at DESC
    LIMIT 100
  `)).map((payment) => ({
    id: payment.id,
    userId: payment.user_id,
    member: payment.gamertag || "No member linked",
    email: payment.email || "",
    provider: payment.provider,
    amount: payment.amount,
    tier: payment.tier,
    status: payment.status,
    reference: payment.reference,
    createdAt: payment.created_at
  }));
  sendJson(response, 200, { payments });
}

async function createAdminPayment(request, response) {
  const actor = await requireAdmin(request, response);
  if (!actor) return;
  const body = await readJson(request);
  const allowedTiers = ["Spawn", "Loadout", "Killstreak", "Prestige"];
  const allowedStatuses = ["pending_manual_review", "confirmed", "rejected", "refunded"];
  const provider = String(body.provider || "manual").trim().slice(0, 60);
  const reference = String(body.reference || "").trim().slice(0, 160);
  const amount = Number(body.amount || 0);
  const tier = body.tier ? String(body.tier).trim() : null;
  const status = String(body.status || "pending_manual_review").trim();
  const userId = body.userId ? String(body.userId).trim() : null;

  if (!provider) {
    sendJson(response, 400, { error: "Provider is required." });
    return;
  }
  if (!Number.isFinite(amount) || amount < 0) {
    sendJson(response, 400, { error: "Amount must be 0 or higher." });
    return;
  }
  if (tier && !allowedTiers.includes(tier)) {
    sendJson(response, 400, { error: "Invalid tier." });
    return;
  }
  if (!allowedStatuses.includes(status)) {
    sendJson(response, 400, { error: "Invalid payment status." });
    return;
  }

  let target = null;
  if (userId) {
    target = await db.get("SELECT * FROM users WHERE id = ?", userId);
    if (!target) {
      sendJson(response, 404, { error: "Linked member not found." });
      return;
    }
  }

  const id = crypto.randomUUID();
  await db.run(`
    INSERT INTO payments (id, user_id, provider, amount, tier, status, reference, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `, id, userId, provider, amount, tier, status, reference || null, now());

  if (target && status === "confirmed") {
    const updates = ["support_total = support_total + ?"];
    const values = [amount];
    if (tier) {
      const effectiveTier = (tierRank[tier] || 0) > (tierRank[target.tier] || 0) ? tier : target.tier;
      updates.push("tier = ?", "tier_badges = ?");
      values.push(effectiveTier, tierBadgesWith(target.tier_badges, target.tier, tier));
    }
    updates.push("updated_at = ?");
    values.push(now(), target.id);
    await db.run(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`, ...values);
  }

  await logAudit(actor.id, "admin.payment.create", { paymentId: id, userId, provider, amount, tier, status });
  await queueNotification("payment-recorded", { actor: actor.email, userId, provider, amount, tier, status, reference });
  sendJson(response, 201, { payment: { id, userId, provider, amount, tier, status, reference }, message: "Payment record saved." });
}

async function listAdminNotifications(request, response) {
  const actor = await requireAdmin(request, response);
  if (!actor) return;
  const notifications = (await db.all(`
    SELECT id, type, email_to, payload, status, category, email_subject, sent_at, error, created_at
    FROM notifications
    WHERE category IN ('account', 'upload', 'security', 'revenue', 'moderation')
    ORDER BY created_at DESC
    LIMIT 100
  `)).map((notification) => ({
    id: notification.id,
    type: notification.type,
    category: notification.category || "general",
    subject: notification.email_subject || "",
    emailTo: notification.email_to,
    payload: JSON.parse(notification.payload || "{}"),
    status: notification.status,
    sentAt: notification.sent_at || "",
    error: notification.error || "",
    createdAt: notification.created_at
  }));
  sendJson(response, 200, {
    notifications,
    emailSender: {
      configured: isEmailSenderConfigured(),
      provider: "Resend",
      from: resendFromEmail,
      inbound: publicContactEmail
    }
  });
}

async function getLaunchChecklist(request, response) {
  const actor = await requireAdmin(request, response);
  if (!actor) return;
  const policyPages = ["privacy.html", "terms.html", "cookies.html", "upload-terms.html", "affiliate-disclosure.html"];
  const checks = [
    {
      id: "resend",
      label: "Resend outbound email",
      status: isEmailSenderConfigured() ? "ready" : "needs_setup",
      detail: isEmailSenderConfigured()
        ? `Transactional sender configured from ${resendFromEmail}.`
        : "Set RESEND_API_KEY and verify the sending domain before public launch."
    },
    {
      id: "inbound-email",
      label: "Inbound contact email",
      status: "manual_check",
      detail: `${publicContactEmail} should stay routed through Cloudflare Email Routing to the private inbox.`
    },
    {
      id: "policy-pages",
      label: "Public legal pages",
      status: policyPages.every((page) => fs.existsSync(path.join(root, page))) ? "ready" : "needs_setup",
      detail: "Privacy, Terms, Cookie, Upload Terms, and Affiliate Disclosure pages should be live in the footer."
    },
    {
      id: "url-uploads",
      label: "URL-only uploads",
      status: "ready",
      detail: "Direct file uploads are paused. Members submit clip URLs for moderation."
    },
    {
      id: "storage",
      label: "Direct file storage",
      status: "deferred",
      detail: "R2/direct video storage remains out of scope until deliberately enabled."
    },
    {
      id: "payments",
      label: "Tier/payment automation",
      status: "manual",
      detail: "Support tiers are still manually assigned by admin/owner after payment proof."
    },
    {
      id: "backups",
      label: "Database backup",
      status: "manual_check",
      detail: "Back up data/kritix.db before production changes and before any launch migration."
    },
    {
      id: "security",
      label: "Security headers and rate limits",
      status: "ready",
      detail: "Basic security headers and route-specific API rate limits are active."
    }
  ];
  sendJson(response, 200, {
    checks,
    emailSender: {
      provider: "Resend",
      configured: isEmailSenderConfigured(),
      from: resendFromEmail,
      inbound: publicContactEmail
    },
    updatedAt: now()
  });
}

async function listOwnerAnalytics(request, response) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  const ownerSettings = await getOwnerSettingsPayload();

  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const totalEvents = (await db.get("SELECT COUNT(*) AS count FROM analytics_events WHERE created_at >= ?", since)).count;
  const uniqueMembers = (await db.get(`
    SELECT COUNT(DISTINCT user_id) AS count
    FROM analytics_events
    WHERE created_at >= ? AND user_id IS NOT NULL
  `, since)).count;

  const byEvent = await db.all(`
    SELECT event_name AS name, COUNT(*) AS count
    FROM analytics_events
    WHERE created_at >= ?
    GROUP BY event_name
    ORDER BY count DESC, name ASC
  `, since);

  const topPages = await db.all(`
    SELECT COALESCE(NULLIF(page_path, ''), 'unknown') AS page, COUNT(*) AS count
    FROM analytics_events
    WHERE created_at >= ?
    GROUP BY COALESCE(NULLIF(page_path, ''), 'unknown')
    ORDER BY count DESC
    LIMIT 10
  `, since);

  const topTargets = await db.all(`
    SELECT COALESCE(NULLIF(target_label, ''), NULLIF(target_url, ''), target_type, 'unknown') AS target,
           COALESCE(NULLIF(target_type, ''), 'unknown') AS type,
           COUNT(*) AS count
    FROM analytics_events
    WHERE created_at >= ? AND event_name != 'page_view'
    GROUP BY target, type
    ORDER BY count DESC
    LIMIT 12
  `, since);

  const recent = (await db.all(`
    SELECT analytics_events.id, analytics_events.event_name, analytics_events.page_path,
           analytics_events.target_type, analytics_events.target_label, analytics_events.target_url,
           analytics_events.metadata, analytics_events.created_at, users.gamertag
    FROM analytics_events
    LEFT JOIN users ON users.id = analytics_events.user_id
    ORDER BY analytics_events.created_at DESC
    LIMIT 50
  `)).map((event) => ({
    id: event.id,
    eventName: event.event_name,
    pagePath: event.page_path,
    targetType: event.target_type,
    targetLabel: event.target_label,
    targetUrl: event.target_url,
    metadata: JSON.parse(event.metadata || "{}"),
    createdAt: event.created_at,
    member: event.gamertag || "Visitor"
  }));

  sendJson(response, 200, {
    window: "Last 30 days",
    totalEvents,
    uniqueMembers,
    byEvent,
    topPages,
    topTargets,
    recent,
    integrations: {
      googleAnalytics: ownerSettings.googleAnalyticsEnabled && ownerSettings.ga4MeasurementId ? ownerSettings.ga4MeasurementId : "Not connected",
      searchConsole: ownerSettings.searchConsoleStatus || "Not connected",
      ads: ownerSettings.adsEnabled ? "Enabled" : "Not enabled"
    },
    settings: ownerSettings
  });
}

async function getOwnerSettings(request, response) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  sendJson(response, 200, { settings: await getOwnerSettingsPayload() });
}

async function updateOwnerSettings(request, response) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  const body = await readJson(request);
  const boolKeys = [
    "analyticsEnabled",
    "googleAnalyticsEnabled",
    "adsEnabled",
    "affiliateDisclosureEnabled"
  ];
  const stringKeys = [
    "ga4MeasurementId",
    "searchConsoleStatus",
    "adsensePublisherId"
  ];
  const map = {
    analyticsEnabled: "analytics_enabled",
    googleAnalyticsEnabled: "google_analytics_enabled",
    adsEnabled: "ads_enabled",
    affiliateDisclosureEnabled: "affiliate_disclosure_enabled",
    ga4MeasurementId: "ga4_measurement_id",
    searchConsoleStatus: "search_console_status",
    adsensePublisherId: "adsense_publisher_id"
  };

  for (const key of boolKeys) {
    if (body[key] !== undefined) await setSiteSetting(map[key], body[key] ? "true" : "false");
  }
  for (const key of stringKeys) {
    if (body[key] !== undefined) await setSiteSetting(map[key], normalizeAnalyticsValue(body[key], 120));
  }

  await logAudit(actor.id, "owner.settings.update", { keys: Object.keys(body).filter((key) => map[key]) });
  sendJson(response, 200, { settings: await getOwnerSettingsPayload(), message: "Owner settings saved." });
}

async function listOwnerSocialStats(request, response) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  const records = (await db.all(`
    SELECT *
    FROM social_stats
    ORDER BY recorded_at DESC, created_at DESC
    LIMIT 200
  `)).map(socialStatPayload);

  const latestByPlatform = new Map();
  for (const record of records) {
    if (!latestByPlatform.has(record.platform)) latestByPlatform.set(record.platform, record);
  }

  sendJson(response, 200, {
    platforms: socialPlatforms,
    modes: Array.from(socialModes),
    summary: Array.from(latestByPlatform.values()),
    records
  });
}

async function createOwnerSocialStat(request, response) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  const body = await readJson(request);
  const platform = normalizeAnalyticsValue(body.platform, 40);
  const mode = normalizeAnalyticsValue(body.mode || "manual", 30);
  const followers = normalizePositiveInteger(body.followers);
  const views = normalizePositiveInteger(body.views);
  const engagements = normalizePositiveInteger(body.engagements);
  const watchTime = normalizeAnalyticsValue(body.watchTime, 80);
  const bestUrl = normalizeExternalUrl(body.bestUrl);
  const notes = normalizeAnalyticsValue(body.notes, 300);
  const recordedAt = normalizeStatDate(body.recordedAt);

  if (!platform) {
    sendJson(response, 400, { error: "Platform is required." });
    return;
  }
  if (!socialModes.has(mode)) {
    sendJson(response, 400, { error: "Invalid platform mode." });
    return;
  }
  if (body.bestUrl && !bestUrl) {
    sendJson(response, 400, { error: "Best post URL must start with http or https." });
    return;
  }
  if (Number.isNaN(Date.parse(recordedAt))) {
    sendJson(response, 400, { error: "Recorded date is invalid." });
    return;
  }

  const id = crypto.randomUUID();
  const createdAt = now();
  await db.run(`
    INSERT INTO social_stats (id, platform, mode, followers, views, engagements, watch_time, best_url, notes, recorded_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, id, platform, mode, followers, views, engagements, watchTime, bestUrl, notes, recordedAt, createdAt, createdAt);

  await logAudit(actor.id, "owner.social_stats.create", { id, platform, mode, followers, views, engagements, recordedAt });
  sendJson(response, 201, {
    stat: socialStatPayload(await db.get("SELECT * FROM social_stats WHERE id = ?", id)),
    message: "Platform stat saved."
  });
}

async function updateOwnerSocialStat(request, response, statId) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  const existing = await db.get("SELECT * FROM social_stats WHERE id = ?", statId);
  if (!existing) {
    sendJson(response, 404, { error: "Platform stat not found." });
    return;
  }

  const body = await readJson(request);
  const platform = body.platform !== undefined ? normalizeAnalyticsValue(body.platform, 40) : existing.platform;
  const mode = body.mode !== undefined ? normalizeAnalyticsValue(body.mode, 30) : existing.mode;
  const followers = body.followers !== undefined ? normalizePositiveInteger(body.followers) : existing.followers;
  const views = body.views !== undefined ? normalizePositiveInteger(body.views) : existing.views;
  const engagements = body.engagements !== undefined ? normalizePositiveInteger(body.engagements) : existing.engagements;
  const watchTime = body.watchTime !== undefined ? normalizeAnalyticsValue(body.watchTime, 80) : existing.watch_time;
  const bestUrl = body.bestUrl !== undefined ? normalizeExternalUrl(body.bestUrl) : existing.best_url;
  const notes = body.notes !== undefined ? normalizeAnalyticsValue(body.notes, 300) : existing.notes;
  const recordedAt = body.recordedAt !== undefined ? normalizeStatDate(body.recordedAt) : existing.recorded_at;

  if (!platform) {
    sendJson(response, 400, { error: "Platform is required." });
    return;
  }
  if (!socialModes.has(mode)) {
    sendJson(response, 400, { error: "Invalid platform mode." });
    return;
  }
  if (body.bestUrl && !bestUrl) {
    sendJson(response, 400, { error: "Best post URL must start with http or https." });
    return;
  }
  if (Number.isNaN(Date.parse(recordedAt))) {
    sendJson(response, 400, { error: "Recorded date is invalid." });
    return;
  }

  await db.run(`
    UPDATE social_stats
    SET platform = ?, mode = ?, followers = ?, views = ?, engagements = ?, watch_time = ?, best_url = ?, notes = ?, recorded_at = ?, updated_at = ?
    WHERE id = ?
  `, platform, mode, followers, views, engagements, watchTime, bestUrl, notes, recordedAt, now(), statId);

  await logAudit(actor.id, "owner.social_stats.update", { id: statId, platform, mode });
  sendJson(response, 200, {
    stat: socialStatPayload(await db.get("SELECT * FROM social_stats WHERE id = ?", statId)),
    message: "Platform stat updated."
  });
}

async function deleteOwnerSocialStat(request, response, statId) {
  const actor = await requireOwner(request, response);
  if (!actor) return;
  const existing = await db.get("SELECT * FROM social_stats WHERE id = ?", statId);
  if (!existing) {
    sendJson(response, 404, { error: "Platform stat not found." });
    return;
  }
  await db.run("DELETE FROM social_stats WHERE id = ?", statId);
  await logAudit(actor.id, "owner.social_stats.delete", { id: statId, platform: existing.platform });
  sendJson(response, 200, { message: "Platform stat deleted." });
}

async function listModerationQueue(request, response) {
  const actor = await requireModerator(request, response);
  if (!actor) return;

  const uploads = await db.all(`
    SELECT uploads.id, uploads.filename, uploads.title, uploads.file_size, uploads.mime_type, uploads.status,
           uploads.website_consent, uploads.social_consent, uploads.stored_path, uploads.source_type, uploads.source_url, uploads.platform, uploads.game,
           uploads.created_at, users.gamertag, users.email
    FROM uploads
    LEFT JOIN users ON users.id = uploads.user_id
    ORDER BY uploads.created_at DESC
    LIMIT 100
  `);

  const comments = await db.all(`
    SELECT comments.id, comments.target_type, comments.target_id, comments.body, comments.status,
           comments.created_at, users.gamertag, users.email
    FROM comments
    LEFT JOIN users ON users.id = comments.user_id
    ORDER BY comments.created_at DESC
    LIMIT 100
  `);

  sendJson(response, 200, {
    actor: publicUser(actor),
    uploads: uploads.map((upload) => ({
      id: upload.id,
      filename: upload.filename,
      title: upload.title,
      fileSize: upload.file_size,
      mimeType: upload.mime_type,
      sourceType: upload.source_type || "file",
      sourceUrl: upload.source_url || "",
      platform: upload.platform || "",
      game: upload.game || "",
      status: upload.status,
      stored: Boolean(upload.stored_path),
      websiteConsent: Boolean(upload.website_consent),
      socialConsent: Boolean(upload.social_consent),
      createdAt: upload.created_at,
      member: upload.gamertag || "Deleted member",
      email: upload.email || ""
    })),
    comments: comments.map((comment) => ({
      id: comment.id,
      targetType: comment.target_type,
      targetId: comment.target_id,
      body: comment.body,
      status: comment.status,
      createdAt: comment.created_at,
      member: comment.gamertag || "Deleted member",
      email: comment.email || ""
    }))
  });
}

async function updateModerationUpload(request, response, uploadId) {
  const actor = await requireModerator(request, response);
  if (!actor) return;

  const body = await readJson(request);
  const allowedStatuses = ["pending_review", "approved", "rejected", "hidden"];
  if (!allowedStatuses.includes(body.status)) {
    sendJson(response, 400, { error: "Invalid upload status." });
    return;
  }

  const upload = await db.get("SELECT * FROM uploads WHERE id = ?", uploadId);
  if (!upload) {
    sendJson(response, 404, { error: "Upload not found." });
    return;
  }

  await db.run("UPDATE uploads SET status = ? WHERE id = ?", body.status, uploadId);
  await logAudit(actor.id, "moderation.upload.update", { uploadId, status: body.status });
  await queueNotification("moderation-upload-update", {
    actor: actor.email,
    uploadId,
    filename: upload.filename,
    status: body.status
  });
  sendJson(response, 200, { message: "Upload status updated.", upload: { id: uploadId, status: body.status } });
}

async function deleteModerationUpload(request, response, uploadId) {
  const actor = await requireModerator(request, response);
  if (!actor) return;

  const upload = await db.get("SELECT * FROM uploads WHERE id = ?", uploadId);
  if (!upload) {
    sendJson(response, 404, { error: "Upload not found." });
    return;
  }

  if (upload.stored_path) {
    const resolvedPath = path.resolve(upload.stored_path);
    const storageRoot = path.resolve(uploadStorageDir);
    if (resolvedPath.startsWith(`${storageRoot}${path.sep}`)) {
      await fs.promises.unlink(resolvedPath).catch((error) => {
        if (error.code !== "ENOENT") throw error;
      });
    }
  }

  await db.run("DELETE FROM reactions WHERE target_type = 'upload' AND target_id = ?", uploadId);
  await db.run("DELETE FROM shares WHERE target_type = 'upload' AND target_id = ?", uploadId);
  await db.run("DELETE FROM comments WHERE target_type = 'upload' AND target_id = ?", uploadId);
  await db.run("DELETE FROM uploads WHERE id = ?", uploadId);
  await logAudit(actor.id, "moderation.upload.delete", {
    uploadId,
    filename: upload.filename,
    sourceType: upload.source_type || "file"
  });
  await queueNotification("moderation-upload-delete", {
    actor: actor.email,
    uploadId,
    filename: upload.filename
  });
  sendJson(response, 200, { message: "Clip request deleted." });
}

async function updateModerationComment(request, response, commentId) {
  const actor = await requireModerator(request, response);
  if (!actor) return;

  const body = await readJson(request);
  const allowedStatuses = ["published", "hidden", "removed"];
  if (!allowedStatuses.includes(body.status)) {
    sendJson(response, 400, { error: "Invalid comment status." });
    return;
  }

  const comment = await db.get("SELECT * FROM comments WHERE id = ?", commentId);
  if (!comment) {
    sendJson(response, 404, { error: "Comment not found." });
    return;
  }

  await db.run("UPDATE comments SET status = ? WHERE id = ?", body.status, commentId);
  await logAudit(actor.id, "moderation.comment.update", { commentId, status: body.status });
  await queueNotification("moderation-comment-update", {
    actor: actor.email,
    commentId,
    targetType: comment.target_type,
    targetId: comment.target_id,
    status: body.status
  });
  sendJson(response, 200, { message: "Comment status updated.", comment: { id: commentId, status: body.status } });
}

async function handleApi(request, response, url) {
  try {
    const rate = apiRateLimitFor(request, url.pathname);
    if (checkRateLimit(request, response, rate.limit, rate.windowMs)) return;
    if (url.pathname === "/api/signup") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await handleSignup(request, response);
    }
    if (url.pathname === "/api/login") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await handleLogin(request, response);
    }
    if (url.pathname === "/api/2fa/login") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await verifyTwoFactorLogin(request, response);
    }
    if (url.pathname === "/api/logout") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return handleLogout(request, response);
    }
    if (url.pathname === "/api/me") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return sendJson(response, 200, { user: publicUser(await getCurrentUser(request)) });
    }
    if (url.pathname === "/api/profile") {
      if (rejectUnsupportedApiMethod(request, response, ["GET", "PATCH"])) return;
      if (request.method === "PATCH") return await updateMemberProfile(request, response);
      return getMemberProfile(request, response);
    }
    if (url.pathname === "/api/request-email-verification") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await requestEmailVerification(request, response);
    }
    if (url.pathname === "/api/verify-email") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await verifyEmail(request, response);
    }
    if (url.pathname === "/api/request-password-reset") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await requestPasswordReset(request, response);
    }
    if (url.pathname === "/api/reset-password") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await resetPassword(request, response);
    }
    if (url.pathname === "/api/2fa") {
      if (rejectUnsupportedApiMethod(request, response, ["PATCH"])) return;
      return await setTwoFactor(request, response);
    }
    if (url.pathname === "/api/uploads") {
      if (request.method === "POST") return await createUploadRequest(request, response);
      if (request.method === "GET") return listMyUploads(request, response);
      return rejectUnsupportedApiMethod(request, response, ["GET", "POST"]);
    }
    if (url.pathname === "/api/community-clips") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return listCommunityClips(request, response);
    }
    const uploadMediaMatch = url.pathname.match(/^\/api\/uploads\/([^/]+)\/media$/);
    if (uploadMediaMatch) {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return serveUploadMedia(request, response, decodeURIComponent(uploadMediaMatch[1]));
    }
    if (url.pathname === "/api/comments") {
      if (request.method === "POST") return await createComment(request, response);
      if (request.method === "GET") return listComments(request, response, url);
      return rejectUnsupportedApiMethod(request, response, ["GET", "POST"]);
    }
    if (url.pathname === "/api/reactions") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await createReaction(request, response);
    }
    if (url.pathname === "/api/analytics/events") {
      if (rejectUnsupportedApiMethod(request, response, ["POST"])) return;
      return await createAnalyticsEvent(request, response);
    }
    if (url.pathname === "/api/admin/users") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return listAdminUsers(request, response);
    }
    if (url.pathname === "/api/admin/audit-logs") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return listAuditLogs(request, response);
    }
    if (url.pathname === "/api/admin/payments") {
      if (request.method === "GET") return listAdminPayments(request, response);
      if (request.method === "POST") return await createAdminPayment(request, response);
      return rejectUnsupportedApiMethod(request, response, ["GET", "POST"]);
    }
    if (url.pathname === "/api/admin/notifications") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return listAdminNotifications(request, response);
    }
    if (url.pathname === "/api/admin/launch-checklist") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return getLaunchChecklist(request, response);
    }
    if (url.pathname === "/api/admin/analytics") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return listOwnerAnalytics(request, response);
    }
    if (url.pathname === "/api/admin/settings") {
      if (request.method === "GET") return getOwnerSettings(request, response);
      if (request.method === "PATCH") return await updateOwnerSettings(request, response);
      return rejectUnsupportedApiMethod(request, response, ["GET", "PATCH"]);
    }
    if (url.pathname === "/api/admin/social-stats") {
      if (request.method === "GET") return listOwnerSocialStats(request, response);
      if (request.method === "POST") return await createOwnerSocialStat(request, response);
      return rejectUnsupportedApiMethod(request, response, ["GET", "POST"]);
    }
    const socialStatMatch = url.pathname.match(/^\/api\/admin\/social-stats\/([^/]+)$/);
    if (socialStatMatch) {
      if (request.method === "PATCH") return await updateOwnerSocialStat(request, response, decodeURIComponent(socialStatMatch[1]));
      if (request.method === "DELETE") return deleteOwnerSocialStat(request, response, decodeURIComponent(socialStatMatch[1]));
      return rejectUnsupportedApiMethod(request, response, ["PATCH", "DELETE"]);
    }
    const adminUserMatch = url.pathname.match(/^\/api\/admin\/users\/([^/]+)$/);
    if (adminUserMatch) {
      if (rejectUnsupportedApiMethod(request, response, ["PATCH"])) return;
      return await updateAdminUser(request, response, decodeURIComponent(adminUserMatch[1]));
    }
    if (url.pathname === "/api/moderation/queue") {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return listModerationQueue(request, response);
    }
    const moderationUploadMediaMatch = url.pathname.match(/^\/api\/moderation\/uploads\/([^/]+)\/media$/);
    if (moderationUploadMediaMatch) {
      if (rejectUnsupportedApiMethod(request, response, ["GET"])) return;
      return serveModerationUploadMedia(request, response, decodeURIComponent(moderationUploadMediaMatch[1]));
    }
    const moderationUploadMatch = url.pathname.match(/^\/api\/moderation\/uploads\/([^/]+)$/);
    if (moderationUploadMatch) {
      if (request.method === "PATCH") return await updateModerationUpload(request, response, decodeURIComponent(moderationUploadMatch[1]));
      if (request.method === "DELETE") return await deleteModerationUpload(request, response, decodeURIComponent(moderationUploadMatch[1]));
      return rejectUnsupportedApiMethod(request, response, ["PATCH", "DELETE"]);
    }
    const moderationCommentMatch = url.pathname.match(/^\/api\/moderation\/comments\/([^/]+)$/);
    if (moderationCommentMatch) {
      if (rejectUnsupportedApiMethod(request, response, ["PATCH"])) return;
      return await updateModerationComment(request, response, decodeURIComponent(moderationCommentMatch[1]));
    }
    sendJson(response, 404, { error: "API route not found." });
  } catch (error) {
    sendJson(response, 500, { error: "Server error.", detail: error.message });
  }
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  const requestHost = String(request.headers.host || "").toLowerCase();

  if (requestHost.startsWith("localhost:")) {
    response.writeHead(308, {
      Location: `http://127.0.0.1:${port}${request.url}`,
      ...securityHeaders
    });
    response.end();
    return;
  }

  if (url.pathname.startsWith("/api/") && url.pathname !== "/api/discord-widget") {
    await handleApi(request, response, url);
    return;
  }

  if (url.pathname === "/api/discord-widget") {
    if (request.method !== "GET") {
      sendJson(response, 405, { error: "Method not allowed." }, { Allow: "GET" });
      return;
    }
    fetch("https://discord.com/api/guilds/819129631092768808/widget.json")
      .then((discordResponse) => {
        if (!discordResponse.ok) throw new Error(`Discord widget responded with ${discordResponse.status}`);
        return discordResponse.text();
      })
      .then((body) => {
        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...securityHeaders });
        response.end(body);
      })
      .catch(() => {
        response.writeHead(502, { "Content-Type": "application/json; charset=utf-8", ...securityHeaders });
        response.end(JSON.stringify({ members: [], presence_count: 0 }));
      });
    return;
  }

  const requestedPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.normalize(path.join(root, requestedPath));
  const pageName = path.basename(filePath);

  if (!filePath.startsWith(root)) {
    response.writeHead(403, securityHeaders);
    response.end("Forbidden");
    return;
  }

  const lowerFilePath = filePath.toLowerCase();
  const blockedStaticFile = filePath === __filename
    || lowerFilePath.startsWith(dataDir.toLowerCase() + path.sep)
    || [".db", ".sqlite", ".sqlite3", ".env"].includes(path.extname(lowerFilePath));

  if (blockedStaticFile) {
    response.writeHead(403, securityHeaders);
    response.end("Forbidden");
    return;
  }

  const pageRule = protectedPages[pageName];
  const currentUser = await getCurrentUser(request);
  if (pageRule && !canAccessPage(currentUser, pageRule)) {
    sendLockedPage(response, pageRule, currentUser);
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404, securityHeaders);
      response.end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      ...securityHeaders
    });
    response.end(data);
  });
});

async function main() {
  await initializeDatabase();
  server.listen(port, host);
}

main().catch((error) => {
  console.error(`KriTix server failed to start: ${error.message}`);
  process.exitCode = 1;
});
