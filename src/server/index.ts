import { drizzle } from "drizzle-orm/node-postgres";
// import { usersTable } from "./db/schema";
import * as schema from "./db/schema";

// export const db = drizzle("postgresql://postgres:92081345@localhost:5432/postgres");
export const db = drizzle(
  "postgresql://postgres:92081345@localhost:5432/postgres",
  { schema }
);
