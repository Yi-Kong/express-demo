import "dotenv/config";
import app from "./app.js";
import { pool } from "./db/index.js";

const port = process.env.PORT || 3000;

async function start() {
  try {
    await pool.query("SELECT 1");
    console.log("Database connection successful");
  } catch (error) {
    console.error("Database connection failed", error);
  }

  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

start();
