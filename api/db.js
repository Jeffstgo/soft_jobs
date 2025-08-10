import pkg from "pg";
import "dotenv/config.js";

const { Pool } = pkg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


const _query = pool.query.bind(pool);
pool.query = (...args) => {
  console.log("SQL:", args[0]);
  return _query(...args);
};
