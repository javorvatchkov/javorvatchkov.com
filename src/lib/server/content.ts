import { asc, eq } from 'drizzle-orm';
import { defaultProfile, defaultProjects, type Profile, type Project } from '#lib/content';
import { db } from './db';
import { inquiries, profile, projects } from './db/schema';

let dbWarningLogged = false;

function warnDatabaseUnavailable() {
	if (dbWarningLogged) return;
	dbWarningLogged = true;
	console.warn('Database unavailable, using fallback content.');
}

export async function getProfile(): Promise<Profile> {
	if (!db) return defaultProfile;
	try {
		const row = await db.query.profile.findFirst({ where: eq(profile.id, 1) });
		if (!row) return defaultProfile;
		return {
			name: row.name,
			title: row.title,
			location: row.location,
			tagline: row.tagline,
			intro: row.intro,
			about: row.about,
			email: row.email,
			linkedin: row.linkedin,
			github: row.github,
			heroImage: row.heroImage,
			avatarImage: row.avatarImage
		};
	} catch {
		warnDatabaseUnavailable();
		return defaultProfile;
	}
}

export async function getProjects(): Promise<Project[]> {
	if (!db) return defaultProjects;
	try {
		const rows = await db.query.projects.findMany({ orderBy: [asc(projects.sortOrder)] });
		if (rows.length === 0) return defaultProjects;
		return rows.map((row) => ({
			slug: row.slug,
			title: row.title,
			role: row.role,
			year: row.year,
			summary: row.summary,
			body: row.body,
			url: row.url,
			thumbnail: row.thumbnail,
			color: row.color,
			sortOrder: row.sortOrder
		}));
	} catch {
		warnDatabaseUnavailable();
		return defaultProjects;
	}
}

export async function getProject(slug: string): Promise<Project | undefined> {
	const all = await getProjects();
	return all.find((project) => project.slug === slug);
}

export async function createInquiry(input: { name: string; email: string; message: string }) {
	if (!db) {
		throw new Error('Database is not configured');
	}
	await db.insert(inquiries).values(input);
}

export async function dbReady() {
	if (!db) return false;
	try {
		await db.query.profile.findFirst();
		return true;
	} catch {
		return false;
	}
}
