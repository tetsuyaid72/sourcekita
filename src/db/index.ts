import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL atau SUPABASE_DB_URL belum diatur untuk Drizzle ORM.');
}

const client = postgres(connectionString, {
  prepare: false,
});

export const db = drizzle(client, { schema });
export { schema };
