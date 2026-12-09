import { dbReady } from '#lib/server/content';
import { json } from '@sveltejs/kit';

export async function GET() {
	const database = await dbReady();
	return json({ ok: true, database });
}
