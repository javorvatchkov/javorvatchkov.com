import { DATABASE_URL } from '$app/env/private';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const url = DATABASE_URL;

export const sql = url ? postgres(url, { max: 4 }) : null;
export const db = sql ? drizzle(sql, { schema }) : null;
