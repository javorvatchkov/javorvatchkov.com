import { defaultProfile, defaultProjects } from '#lib/content';
import { db } from './index';
import { profile, projects } from './schema';

export async function seedIfEmpty() {
	if (!db) return;

	try {
		const existing = await db.query.profile.findFirst();
		if (!existing) {
			await db.insert(profile).values({ id: 1, ...defaultProfile });
		}

		const existingProjects = await db.query.projects.findFirst();
		if (!existingProjects) {
			await db.insert(projects).values(defaultProjects);
		}
	} catch {
		console.warn('Database seed skipped: Postgres is not reachable.');
	}
}
