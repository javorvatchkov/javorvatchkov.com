<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/Footer.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import SectionTrail from '#lib/components/SectionTrail.svelte';
	import '#lib/styles/app.css';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@1..144,100..900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="shell">
	<Nav profile={data.profile} />
	<SectionTrail />
	{@render children()}
	<Footer profile={data.profile} />
</div>
