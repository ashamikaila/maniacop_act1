import { type Config } from "drizzle-kit";

import { env } from "act1/env";

export default {
  schema: "./src/server/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
  tablesFilter: ["maniacop_act1_*"],
} satisfies Config;
