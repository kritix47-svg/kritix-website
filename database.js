const { DatabaseSync } = require("node:sqlite");
const { Pool } = require("pg");

function normalizeParams(params) {
  if (params.length === 1 && Array.isArray(params[0])) {
    return params[0];
  }

  return params;
}

function toPostgresSql(sql) {
  let placeholder = 0;
  let output = "";
  let inSingleQuote = false;
  let inDoubleQuote = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let index = 0; index < sql.length; index += 1) {
    const char = sql[index];
    const next = sql[index + 1];

    if (inLineComment) {
      output += char;
      if (char === "\n") {
        inLineComment = false;
      }
      continue;
    }

    if (inBlockComment) {
      output += char;
      if (char === "*" && next === "/") {
        output += next;
        index += 1;
        inBlockComment = false;
      }
      continue;
    }

    if (!inSingleQuote && !inDoubleQuote && char === "-" && next === "-") {
      output += char + next;
      index += 1;
      inLineComment = true;
      continue;
    }

    if (!inSingleQuote && !inDoubleQuote && char === "/" && next === "*") {
      output += char + next;
      index += 1;
      inBlockComment = true;
      continue;
    }

    if (!inDoubleQuote && char === "'") {
      output += char;
      if (inSingleQuote && next === "'") {
        output += next;
        index += 1;
      } else {
        inSingleQuote = !inSingleQuote;
      }
      continue;
    }

    if (!inSingleQuote && char === '"') {
      output += char;
      inDoubleQuote = !inDoubleQuote;
      continue;
    }

    if (!inSingleQuote && !inDoubleQuote && char === "?") {
      placeholder += 1;
      output += `$${placeholder}`;
      continue;
    }

    output += char;
  }

  return output;
}

async function createSqliteDatabase(sqlitePath) {
  if (!sqlitePath) {
    throw new Error("sqlitePath is required when DATABASE_URL is not configured.");
  }

  const sqlite = new DatabaseSync(sqlitePath);

  return {
    kind: "sqlite",
    async exec(sql) {
      sqlite.exec(sql);
    },
    async run(sql, ...params) {
      return sqlite.prepare(sql).run(...normalizeParams(params));
    },
    async get(sql, ...params) {
      return sqlite.prepare(sql).get(...normalizeParams(params));
    },
    async all(sql, ...params) {
      return sqlite.prepare(sql).all(...normalizeParams(params));
    },
    async close() {
      sqlite.close();
    },
  };
}

async function createPostgresDatabase(databaseUrl) {
  if (!databaseUrl) {
    throw new Error("databaseUrl is required for Postgres.");
  }

  const useSsl = process.env.PGSSLMODE !== "disable";
  const pool = new Pool({
    connectionString: databaseUrl,
    ssl: useSsl ? { rejectUnauthorized: false } : false,
  });

  return {
    kind: "postgres",
    async exec(sql) {
      return pool.query(sql);
    },
    async run(sql, ...params) {
      return pool.query(toPostgresSql(sql), normalizeParams(params));
    },
    async get(sql, ...params) {
      const result = await pool.query(toPostgresSql(sql), normalizeParams(params));
      return result.rows[0] || null;
    },
    async all(sql, ...params) {
      const result = await pool.query(toPostgresSql(sql), normalizeParams(params));
      return result.rows;
    },
    async close() {
      await pool.end();
    },
  };
}

async function createDatabase(options = {}) {
  const databaseUrl = options.databaseUrl || process.env.DATABASE_URL;

  if (databaseUrl) {
    return createPostgresDatabase(databaseUrl);
  }

  return createSqliteDatabase(options.sqlitePath);
}

module.exports = {
  createDatabase,
  toPostgresSql,
};
