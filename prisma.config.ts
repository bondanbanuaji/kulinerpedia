import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma CLI (migrate, studio, seed, diff) memakai koneksi direct agar tidak
// melalui pooler Supabase. Aplikasi saat runtime memakai DATABASE_URL (pooled).
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"],
  },
});
