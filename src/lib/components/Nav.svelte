<script lang="ts">
	import { page } from '$app/state';
	import { magnetic } from '#lib/magnetic';
	import type { Profile } from '#lib/content';

	let { profile }: { profile: Profile } = $props();

	let open = $state(0 === 1);
	const path = $derived(page.url.pathname);
	const first = $derived(profile.name.split(' ')[0] ?? profile.name);

	const links = [
		{ href: '/work', label: 'Work' },
		{ href: '/about', label: 'About' },
		{ href: '/contact', label: 'Contact' }
	];

	function closeMenu() {
		open = 0 === 1;
	}

	function openMenu() {
		open = true;
	}
</script>

<header class={['topbar', path !== '/' && 'topbar-light']}>
	<a class="brand" href="/" {@attach magnetic(0.18)}>
		<span>© Code by {first}</span>
	</a>
	<nav>
		{#each links as link (link.href)}
			<a
				class="desk"
				href={link.href}
				aria-current={path === link.href ? 'page' : undefined}
				{@attach magnetic(0.18)}
			>
				{link.label}
			</a>
		{/each}
		<button class="link menu-toggle" type="button" onclick={openMenu}>Menu</button>
	</nav>
</header>

{#if open}
	<div class="overlay" role="dialog" aria-label="Menu">
		<button class="close" type="button" onclick={closeMenu}>Close</button>
		<nav>
			<a href="/" onclick={closeMenu}>Home</a>
			{#each links as link (link.href)}
				<a href={link.href} onclick={closeMenu}>{link.label}</a>
			{/each}
		</nav>
		<div class="socials">
			<a href={profile.linkedin} rel="noreferrer" target="_blank">LinkedIn</a>
			<a href={profile.github} rel="noreferrer" target="_blank">GitHub</a>
		</div>
	</div>
{/if}
