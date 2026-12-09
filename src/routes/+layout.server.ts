import { getProfile } from '#lib/server/content';

export async function load() {
	return {
		profile: await getProfile()
	};
}
