const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createDatabase } = require("../database");

const root = path.join(__dirname, "..");
const protectedOwnerEmail = "kritix47@gmail.com";

function loadEnvFile(filePath = path.join(root, ".env")) {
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

function now() {
  return new Date().toISOString();
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function ownerEmail() {
  return String(process.env.KRITIX_OWNER_EMAIL || protectedOwnerEmail).trim().toLowerCase();
}

function ownerGamertag() {
  return String(process.env.KRITIX_OWNER_GAMERTAG || "KriTix").trim().slice(0, 40) || "KriTix";
}

async function openBootstrapDatabase() {
  if (process.env.DATABASE_URL) {
    return createDatabase({ databaseUrl: process.env.DATABASE_URL });
  }

  if (process.env.ALLOW_SQLITE_OWNER_BOOTSTRAP === "1" && process.env.OWNER_BOOTSTRAP_SQLITE_PATH) {
    return createDatabase({ sqlitePath: process.env.OWNER_BOOTSTRAP_SQLITE_PATH });
  }

  throw new Error("DATABASE_URL is required for owner bootstrap. SQLite bootstrap requires ALLOW_SQLITE_OWNER_BOOTSTRAP=1 and OWNER_BOOTSTRAP_SQLITE_PATH.");
}

async function ensureOwner() {
  loadEnvFile();

  const password = String(process.env.KRITIX_OWNER_PASSWORD || "");
  if (password.length < 12) {
    throw new Error("KRITIX_OWNER_PASSWORD is required and must be at least 12 characters.");
  }

  const email = ownerEmail();
  if (email !== protectedOwnerEmail) {
    throw new Error(`KRITIX_OWNER_EMAIL must stay ${protectedOwnerEmail}.`);
  }

  const database = await openBootstrapDatabase();
  const createdAt = now();

  try {
    const existing = await database.get("SELECT * FROM users WHERE lower(email) = lower(?)", email);
    if (existing) {
      await database.run(`
        UPDATE users
        SET gamertag = ?, password_hash = ?, tier = 'Prestige', role = 'owner',
            email_verified = 1, two_factor_enabled = 0, updated_at = ?
        WHERE id = ?
      `, ownerGamertag(), hashPassword(password), createdAt, existing.id);
      return { action: "updated", email };
    }

    await database.run(`
      INSERT INTO users (
        id, gamertag, email, password_hash, discord, support_platform, marketing_consent,
        tier, role, support_total, email_verified, two_factor_enabled, tier_badges, created_at, updated_at
      )
      VALUES (?, ?, ?, ?, NULL, NULL, 0, 'Prestige', 'owner', 0, 1, 0, ?, ?, ?)
    `,
      crypto.randomUUID(),
      ownerGamertag(),
      email,
      hashPassword(password),
      JSON.stringify(["Spawn", "Loadout", "Killstreak", "Prestige"]),
      createdAt,
      createdAt
    );
    return { action: "created", email };
  } finally {
    await database.close();
  }
}

async function main() {
  const result = await ensureOwner();
  console.log(JSON.stringify({
    ok: true,
    owner: result.email,
    action: result.action
  }, null, 2));
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message || error);
    process.exit(1);
  });
}

module.exports = {
  ensureOwner,
  hashPassword
};
