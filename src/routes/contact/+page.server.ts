import { createInquiry } from '#lib/server/content';
import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const name = String(data.get('name') ?? '').trim();
		const email = String(data.get('email') ?? '').trim();
		const message = String(data.get('message') ?? '').trim();

		if (!name || !email || !message) {
			return fail(400, { missing: true, name, email, message });
		}

		try {
			await createInquiry({ name, email, message });
		} catch {
			return fail(503, {
				error: 'The database is not connected yet. Email me directly in the meantime.',
				name,
				email,
				message
			});
		}

		return { sent: true };
	}
};
