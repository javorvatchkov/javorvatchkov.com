import type { ContributionDay, ContributionYear } from '#lib/github';

const TTL = 60 * 60 * 1000;

let cache: { login: string; at: number; data: ContributionYear } | null = null;

export function githubLogin(url: string) {
	try {
		return new URL(url).pathname.split('/').filter(Boolean)[0] ?? '';
	} catch {
		return '';
	}
}

function parseYear(body: unknown): ContributionYear | null {
	if (!body || typeof body !== 'object') return null;
	const record = body as { total?: { lastYear?: unknown }; contributions?: unknown };
	if (typeof record.total?.lastYear !== 'number' || !Array.isArray(record.contributions)) return null;

	const days: ContributionDay[] = [];
	for (const item of record.contributions) {
		if (!item || typeof item !== 'object') return null;
		const day = item as { date?: unknown; count?: unknown; level?: unknown };
		if (typeof day.date !== 'string' || typeof day.count !== 'number' || typeof day.level !== 'number') {
			return null;
		}
		days.push({
			date: day.date,
			count: day.count,
			level: Math.min(4, Math.max(0, day.level))
		});
	}

	if (days.length === 0) return null;
	return { total: record.total.lastYear, days };
}

export async function getContributions(login: string): Promise<ContributionYear | null> {
	if (!login) return null;
	if (cache && cache.login === login && Date.now() - cache.at < TTL) return cache.data;

	try {
		const response = await fetch(
			`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(login)}?y=last`,
			{
				headers: { accept: 'application/json', 'user-agent': 'javorvatchkov.com' },
				signal: AbortSignal.timeout(5000)
			}
		);
		if (!response.ok) return cache?.data ?? null;
		const data = parseYear(await response.json());
		if (!data) return cache?.data ?? null;
		cache = { login, at: Date.now(), data };
		return data;
	} catch {
		return cache?.data ?? null;
	}
}
