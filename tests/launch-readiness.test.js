const assert = require("node:assert/strict");
const childProcess = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createDatabase } = require("../database");

const root = path.join(__dirname, "..");

async function testEnsureOwnerCreatesProtectedOwnerWithoutLeakingSecrets() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "kritix-owner-test-"));
  const sqlitePath = path.join(tempDir, "owner.db");
  const database = await createDatabase({ sqlitePath });
  try {
    await database.exec(`
      CREATE TABLE users (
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
        email_verified INTEGER NOT NULL DEFAULT 0,
        two_factor_enabled INTEGER NOT NULL DEFAULT 0,
        tier_badges TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);
  } finally {
    await database.close();
  }

  const password = "private-smoke-password";
  const result = childProcess.spawnSync(process.execPath, ["scripts/ensure-owner.js"], {
    cwd: root,
    env: {
      ...process.env,
      ALLOW_SQLITE_OWNER_BOOTSTRAP: "1",
      OWNER_BOOTSTRAP_SQLITE_PATH: sqlitePath,
      KRITIX_OWNER_PASSWORD: password
    },
    encoding: "utf8"
  });

  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.doesNotMatch(result.stdout, /private-smoke-password|postgres:\/\/|re_[A-Za-z0-9]/);
  assert.doesNotMatch(result.stderr, /private-smoke-password|postgres:\/\/|re_[A-Za-z0-9]/);

  const verifyDb = await createDatabase({ sqlitePath });
  try {
    const owner = await verifyDb.get("SELECT email, role, tier, email_verified, two_factor_enabled FROM users WHERE lower(email) = lower(?)", "kritix47@gmail.com");
    assert.equal(owner.email, "kritix47@gmail.com");
    assert.equal(owner.role, "owner");
    assert.equal(owner.tier, "Prestige");
    assert.equal(owner.email_verified, 1);
    assert.equal(owner.two_factor_enabled, 0);
  } finally {
    await verifyDb.close();
  }
}

function testSmokeFallbackIsLocalOnly() {
  const smokeSource = fs.readFileSync(path.join(root, "scripts", "smoke-test.js"), "utf8");
  assert.match(smokeSource, /function isLocalSmokeBase/);
  assert.match(smokeSource, /login\.body\?\.needsTwoFactor && !owner && isLocalSmokeBase\(base\)/);
  assert.match(smokeSource, /Production smoke cannot use the local SQLite session fallback/);
}

function testDeploymentDocsLockLaunchChoices() {
  const deployment = fs.readFileSync(path.join(root, "DEPLOYMENT.md"), "utf8");
  assert.match(deployment, /private GitHub/i);
  assert.match(deployment, /clean Neon/i);
  assert.match(deployment, /Do not upload `data\/kritix\.db`/);
  assert.match(deployment, /Cloudflare DNS cutover only after/i);
  assert.doesNotMatch(deployment, /Import the exported local data/i);
}

async function main() {
  await testEnsureOwnerCreatesProtectedOwnerWithoutLeakingSecrets();
  testSmokeFallbackIsLocalOnly();
  testDeploymentDocsLockLaunchChoices();
  console.log(JSON.stringify({ ok: true, tests: 3 }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
