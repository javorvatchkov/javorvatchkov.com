import { getProjects } from '#lib/server/content';

export async function load() {
	return {
		projects: await getProjects()
	};
}
