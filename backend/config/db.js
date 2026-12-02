require("dotenv").config();

const fs = require("node:fs");
const path = require("node:path");
const { Pool } = require("pg");

const useSsl =
    process.env.PGSSLMODE === "require" ||
    process.env.DATABASE_SSL === "true";

const pool = process.env.DATABASE_URL
    ? new Pool({
          connectionString: process.env.DATABASE_URL,
          ssl: useSsl ? { rejectUnauthorized: false } : false
      })
    : new Pool({
          user: process.env.PGUSER || "postgres",
          host: process.env.PGHOST || "localhost",
          database: process.env.PGDATABASE || "ecomoda",
          password: process.env.PGPASSWORD,
          port: Number(process.env.PGPORT || 5432)
      });

async function initializeDatabase() {
    const schemaPath = path.join(__dirname, "../../database/schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf8");
    await pool.query(schema);
}

module.exports = {
    ...pool,
    query: pool.query.bind(pool),
    end: pool.end.bind(pool),
    initializeDatabase
};