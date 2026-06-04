const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const serverPath = path.join(__dirname, "..", "server.js");
const serverSource = fs.readFileSync(serverPath, "utf8");

assert.ok(
  /require\(["']\.\/database["']\)/.test(serverSource),
  "server.js should load the shared database adapter."
);
assert.ok(
  !/require\(["']node:sqlite["']\)/.test(serverSource),
  "server.js should not import node:sqlite directly."
);
assert.ok(
  !/\bdb\.prepare\(/.test(serverSource),
  "server.js should use adapter get/all/run methods instead of db.prepare."
);

console.log("server-db-readiness tests passed");
