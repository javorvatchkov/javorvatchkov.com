import { getProjects } from '#lib/server/content';
import { getContributions, githubLogin } from '#lib/server/github';

export async function load({ parent }) {
	const { profile } = await parent();
	const [projects, contributions] = await Promise.all([
		getProjects(),
		getContributions(githubLogin(profile.github))
	]);

	return { projects, contributions };
}
