import fs from "fs";
import path from "path";
import { pool } from "./index";

async function runMigrations() {
  const dir = path.join(__dirname, "../../dbtables/migrations");
  const files = fs.readdirSync(dir).sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), "utf8");
    console.log(`Running ${file}`);
    await pool.query(sql);
  }

  console.log("Migrations completed");
  process.exit(0);
}

runMigrations().catch(console.error);
