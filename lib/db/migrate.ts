import { config } from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { getEnvVars } from "../env";

config({
  path: ".env.local",
});

const runMigrate = async () => {
  // Skip migrations in Vercel build environment
  if (process.env.VERCEL && process.env.VERCEL_ENV === 'production') {
    console.log('⏭️  Skipping migrations in Vercel build environment');
    process.exit(0);
  }

  // Validate environment variables
  const env = getEnvVars();
  const connection = postgres(env.POSTGRES_URL, { max: 1 });
  const db = drizzle(connection);

  console.log("⏳ Running migrations...");

  const start = Date.now();
  await migrate(db, { migrationsFolder: "./lib/db/migrations" });
  const end = Date.now();

  console.log("✅ Migrations completed in", end - start, "ms");
  process.exit(0);
};

runMigrate().catch((err) => {
  console.error("❌ Migration failed");
  console.error(err);
  process.exit(1);
});
