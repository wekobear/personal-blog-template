import fs from "node:fs";
import path from "node:path";

export interface EntitlementRecord {
  userId: string;
  plan: "free" | "pro_annual" | "pro_lifetime";
  expiresAt: string | null;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DB_PATH = path.join(DATA_DIR, "local.db");

// Minimal SQL schema shared by Neon Postgres & Local SQLite fallback
const INIT_SQL_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    expires_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS entitlements (
    user_id TEXT PRIMARY KEY,
    plan TEXT NOT NULL DEFAULT 'free',
    expires_at TEXT,
    updated_at TEXT NOT NULL
  )`,
];

let localDb: Promise<import("node:sqlite").DatabaseSync> | undefined;

async function openLocalDb() {
  const { DatabaseSync } = await import("node:sqlite");
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(LOCAL_DB_PATH);
  try {
    for (const statement of INIT_SQL_STATEMENTS) db.exec(statement);
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

function getLocalSqlite() {
  return localDb ??= openLocalDb().catch((error) => {
    localDb = undefined;
    throw error;
  });
}

export async function checkDatabaseHealth() {
  if (process.env.DATABASE_URL) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(process.env.DATABASE_URL);
    await sql`SELECT 1`;
    return;
  }
  const db = await getLocalSqlite();
  db.prepare("SELECT 1").get();
}

/**
 * Looks up whether a user holds an active Pro entitlement.
 * Keeps authorization strictly server-side so paid Markdown never reaches the browser.
 */
export async function getUserEntitlement(
  userId: string | null | undefined,
): Promise<EntitlementRecord> {
  if (!userId) {
    return { userId: "anonymous", plan: "free", expiresAt: null };
  }

  if (process.env.DATABASE_URL) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(process.env.DATABASE_URL);
    const rows = (await sql`
      SELECT user_id, plan, expires_at FROM entitlements WHERE user_id = ${userId} LIMIT 1
    `) as Array<{ user_id: string; plan: string; expires_at: string | null }>;
    const row = rows[0];
    if (!row) return { userId, plan: "free", expiresAt: null };
    return {
      userId: row.user_id,
      plan: (row.plan as EntitlementRecord["plan"]) || "free",
      expiresAt: row.expires_at,
    };
  }

  const db = await getLocalSqlite();
  const row = db
    .prepare("SELECT user_id, plan, expires_at FROM entitlements WHERE user_id = ? LIMIT 1")
    .get(userId);
  if (!row) return { userId, plan: "free", expiresAt: null };
  return {
    userId: String(row.user_id),
    plan: (String(row.plan) as EntitlementRecord["plan"]) || "free",
    expiresAt: row.expires_at ? String(row.expires_at) : null,
  };
}
