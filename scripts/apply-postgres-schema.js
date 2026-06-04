const fs = require("fs");
const path = require("path");
const { createDatabase } = require("../database");

const root = path.join(__dirname, "..");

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

async function main() {
  loadEnvFile();

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to apply the Postgres schema.");
  }

  const schemaPath = path.join(root, "db", "postgres-schema.sql");
  const schema = fs.readFileSync(schemaPath, "utf8");
  const database = await createDatabase({ databaseUrl: process.env.DATABASE_URL });

  try {
    await database.exec(schema);
    console.log(JSON.stringify({ ok: true, schema: "postgres-schema.sql" }, null, 2));
  } finally {
    await database.close();
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
