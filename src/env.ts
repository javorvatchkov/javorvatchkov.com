import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'PostgreSQL connection string from Railway Postgres',
		schema: (value) => value || undefined
	}
});
