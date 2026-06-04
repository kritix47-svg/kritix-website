const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const root = path.join(__dirname, "..");
const dbPath = process.env.SQLITE_DB_PATH || path.join(root, "data", "kritix.db");
const outDir = process.env.EXPORT_DIR || path.join(root, "data", "exports");
const outPath = path.join(outDir, `kritix-export-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);

const tables = [
  "users",
  "sessions",
  "payments",
  "uploads",
  "comments",
  "notifications",
  "audit_logs",
  "reactions",
  "shares",
  "auth_tokens",
  "analytics_events",
  "site_settings",
  "social_stats"
];

if (!fs.existsSync(dbPath)) {
  throw new Error(`SQLite database not found: ${dbPath}`);
}

fs.mkdirSync(outDir, { recursive: true });

const db = new DatabaseSync(dbPath);
const exportData = {
  exportedAt: new Date().toISOString(),
  source: dbPath,
  tables: {}
};

for (const table of tables) {
  const exists = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").get(table);
  exportData.tables[table] = exists ? db.prepare(`SELECT * FROM ${table}`).all() : [];
}

fs.writeFileSync(outPath, JSON.stringify(exportData, null, 2));
console.log(JSON.stringify({
  ok: true,
  output: outPath,
  tables: Object.fromEntries(Object.entries(exportData.tables).map(([table, rows]) => [table, rows.length]))
}, null, 2));
