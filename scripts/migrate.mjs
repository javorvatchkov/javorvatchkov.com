import { readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postgres from 'postgres';

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('DATABASE_URL is required to run migrations.');
	process.exit(1);
}

const migrationsFolder = resolve(dirname(fileURLToPath(import.meta.url)), '../drizzle');
const files = (await readdir(migrationsFolder))
	.filter((name) => name.endsWith('.sql'))
	.sort();

const client = postgres(url, { max: 1 });

await client`
	create table if not exists schema_migrations (
		id text primary key,
		applied_at timestamptz not null default now()
	)
`;

for (const file of files) {
	const already = await client`
		select id from schema_migrations where id = ${file}
	`;
	if (already.length) continue;

	const sqlText = await readFile(resolve(migrationsFolder, file), 'utf8');
	const statements = sqlText
		.split('--> statement-breakpoint')
		.map((part) => part.trim())
		.filter(Boolean);

	for (const statement of statements) {
		await client.unsafe(statement);
	}

	await client`insert into schema_migrations (id) values (${file})`;
	console.log(`Applied ${file}`);
}

await client.end();
console.log('Migrations applied.');
