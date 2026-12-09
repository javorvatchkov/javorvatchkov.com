import { seedIfEmpty } from '#lib/server/db/seed';
import type { Handle } from '@sveltejs/kit/hooks';

let seeding: Promise<void> | null = null;

export const handle: Handle = async ({ resolve, event }) => {
	if (!seeding) {
		seeding = seedIfEmpty().catch((error: unknown) => {
			console.error('Database seed skipped:', error);
			seeding = null;
		});
	}
	await seeding;
	return resolve(event);
};
