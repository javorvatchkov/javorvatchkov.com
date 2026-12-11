<script lang="ts">
	import type { Profile } from '#lib/content';

	let { profile, compact = false }: { profile: Profile; compact?: boolean } = $props();
</script>

<div class={['hero-socials', compact && 'is-compact']}>
	<a href={profile.github} rel="noreferrer" target="_blank" aria-label="GitHub">
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="currentColor"
				d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.2 9.2 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.48A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
			/>
		</svg>
	</a>
	<a href={profile.linkedin} rel="noreferrer" target="_blank" aria-label="LinkedIn">
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="currentColor"
				d="M6.5 9H3.7v11.2h2.8V9zM5.1 3.3A1.7 1.7 0 1 0 5.12 6.7 1.7 1.7 0 0 0 5.1 3.3zM20.3 13.4c0-3.1-1.66-4.54-3.87-4.54-1.78 0-2.58.98-3.03 1.67V9H10.6c.04.86 0 11.2 0 11.2h2.8v-6.25c0-.33.02-.67.12-.91.27-.67.89-1.36 1.93-1.36 1.36 0 1.9 1.04 1.9 2.56v5.96h2.8V13.4z"
			/>
		</svg>
	</a>
	<a href="mailto:{profile.email}" aria-label="Email">
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="currentColor"
				d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75zm2.2.75 6.34 4.23c.28.19.64.19.92 0L18.8 7.5H5.2zm13.05 1.72-5.4 3.6a2.35 2.35 0 0 1-2.6 0l-5.4-3.6v8.03c0 .41.34.75.75.75h12.5c.41 0 .75-.34.75-.75V9.22z"
			/>
		</svg>
	</a>
</div>
