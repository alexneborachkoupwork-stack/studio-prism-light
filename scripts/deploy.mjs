import { execSync } from "child_process";
import { readFileSync, existsSync } from "fs";

// Load .env into process.env
if (existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (key && val && !process.env[key]) process.env[key] = val;
  }
}

const run = (cmd) => execSync(cmd, { stdio: "inherit", env: process.env });

run("npm run build");
run("npx wrangler deploy");
