const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createDatabase } = require("../database");

function loadEnvFile(filePath = path.join(__dirname, "..", ".env")) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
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

const base = process.env.SMOKE_BASE_URL || "http://127.0.0.1:4748";

function isLocalSmokeBase(value) {
  try {
    const hostname = new URL(value).hostname.toLowerCase();
    return hostname === "127.0.0.1" || hostname === "localhost" || hostname === "::1";
  } catch {
    return false;
  }
}

async function request(path, options = {}) {
  const response = await fetch(`${base}${path}`, options);
  const text = await response.text();
  let body = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  return { response, body };
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function hashSessionToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

async function createSmokeOwnerSession(email) {
  const db = await createDatabase({ sqlitePath: path.join(__dirname, "..", "data", "kritix.db") });
  try {
    const owner = await db.get("SELECT * FROM users WHERE lower(email) = lower(?)", email);
    assert(owner?.role === "owner", "Smoke fallback requires the configured owner account.");

    const token = crypto.randomBytes(32).toString("hex");
    const sessionId = hashSessionToken(token);
    await db.run(
      "INSERT INTO sessions (id, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
      sessionId,
      owner.id,
      new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      new Date().toISOString()
    );

    return {
      cookie: `kritix_session=${encodeURIComponent(token)}`,
      owner,
      async cleanup() {
        await db.run("DELETE FROM sessions WHERE id = ?", sessionId);
        await db.close();
      }
    };
  } catch (error) {
    await db.close();
    throw error;
  }
}

let smokeSession = null;

async function main() {
  const home = await request("/");
  assert(home.response.ok, "Home page should load.");

  const publicAdmin = await request("/api/admin/launch-checklist");
  assert(publicAdmin.response.status === 401 || publicAdmin.response.status === 403, "Public admin API must be blocked.");

  const publicUpload = await request("/api/uploads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      sourceUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      title: "Public blocked check",
      ownerConsent: true,
      websiteConsent: true
    })
  });
  assert(publicUpload.response.status === 401 || publicUpload.response.status === 403, "Signed-out users must not submit uploads.");

  const login = await request("/api/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      email: process.env.SMOKE_OWNER_EMAIL || "kritix47@gmail.com",
      password: process.env.SMOKE_OWNER_PASSWORD || "adminkritix"
    })
  });
  assert(login.response.ok, "Owner login should work.");

  let owner = login.body?.user || null;
  let cookie = login.response.headers.get("set-cookie")?.split(";")[0];
  if (login.body?.needsTwoFactor && !owner && isLocalSmokeBase(base)) {
    smokeSession = await createSmokeOwnerSession(process.env.SMOKE_OWNER_EMAIL || "kritix47@gmail.com");
    owner = smokeSession.owner;
    cookie = smokeSession.cookie;
  } else if (login.body?.needsTwoFactor && !owner) {
    throw new Error("Production smoke cannot use the local SQLite session fallback. Disable owner 2FA for launch smoke or use a production-safe test login path.");
  }
  assert(owner?.role === "owner", "Owner login should return owner role.");
  assert(cookie, "Login should set a session cookie.");

  const checklist = await request("/api/admin/launch-checklist", {
    headers: { cookie }
  });
  assert(checklist.response.ok, "Owner should access launch checklist.");
  assert(Array.isArray(checklist.body?.checks), "Launch checklist should return checks.");

  const verification = await request("/api/request-email-verification", {
    method: "POST",
    headers: { cookie }
  });
  assert(verification.response.ok, "Email verification request should work.");
  if (process.env.RESEND_API_KEY) {
    assert(!Object.prototype.hasOwnProperty.call(verification.body || {}, "devToken"), "Configured email must not expose dev tokens.");
  }

  const unsafeUpload = await request("/api/uploads", {
    method: "POST",
    headers: { cookie, "content-type": "application/json" },
    body: JSON.stringify({
      sourceUrl: "https://example.com/not-a-trusted-clip",
      title: "Unsafe domain check",
      ownerConsent: true,
      websiteConsent: true
    })
  });
  assert(unsafeUpload.response.status === 400, "Uploads from unapproved domains must be rejected.");

  console.log(JSON.stringify({
    ok: true,
    base,
    owner: owner.email,
    role: owner.role,
    launchChecks: checklist.body.checks.length,
    resendConfigured: Boolean(process.env.RESEND_API_KEY)
  }, null, 2));

  if (smokeSession) await smokeSession.cleanup();
}

main().catch(async (error) => {
  if (smokeSession) await smokeSession.cleanup().catch(() => {});
  console.error(error.message || error);
  process.exit(1);
});
