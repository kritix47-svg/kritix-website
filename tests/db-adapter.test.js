const assert = require("assert");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { createDatabase, toPostgresSql } = require("../database");

async function testSqliteAdapterUsesBoundParameters() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "kritix-db-test-"));
  const db = await createDatabase({ sqlitePath: path.join(tempDir, "test.db") });
  try {
    await db.exec("CREATE TABLE users (id TEXT PRIMARY KEY, name TEXT NOT NULL)");
    await db.run("INSERT INTO users (id, name) VALUES (?, ?)", "1", "normal");
    await db.run("INSERT INTO users (id, name) VALUES (?, ?)", "2", "x'); DROP TABLE users; --");
    const row = await db.get("SELECT COUNT(*) AS count FROM users");
    assert.equal(row.count, 2);
    const injected = await db.get("SELECT name FROM users WHERE id = ?", "2");
    assert.equal(injected.name, "x'); DROP TABLE users; --");
  } finally {
    await db.close();
  }
}

function testPostgresPlaceholderConversion() {
  const converted = toPostgresSql("SELECT * FROM users WHERE email = ? AND id = ? AND note LIKE '?%'");
  assert.equal(converted, "SELECT * FROM users WHERE email = $1 AND id = $2 AND note LIKE '?%'");
}

async function main() {
  await testSqliteAdapterUsesBoundParameters();
  testPostgresPlaceholderConversion();
  console.log(JSON.stringify({ ok: true, tests: 2 }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
