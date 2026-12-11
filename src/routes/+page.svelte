<script lang="ts">
	import { onMount } from 'svelte';
	import ContributionGraph from '#lib/components/ContributionGraph.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import ProjectShapes from '#lib/components/ProjectShapes.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import StackSection from '#lib/components/StackSection.svelte';
	import { heroAside, processSteps, setupNote } from '#lib/content';
	import { parallax } from '#lib/parallax';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);
	let stepsLeaving = $state(false);
	let nextSection = $state<HTMLElement>();

	function syncSteps() {
		stepsLeaving = window.scrollY > 16;
	}

	function scrollForMore() {
		if (!nextSection) return;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		nextSection.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
		nextSection.focus({ preventScroll: true });
	}

	onMount(syncSteps);
</script>

<svelte:window onscroll={syncSteps} />

<Seo title="{profile.name} • {profile.title}" description={profile.tagline} />

<StackSection label="Products" lift="28vh">
<section class="hero">
	<div class="hero-screen">
		<button
			class="hero-screen-hit"
			type="button"
			aria-label="Scroll for more"
			onclick={scrollForMore}
		></button>
		<div class="hero-photo">
			<img
				src={profile.heroImage}
				alt="Javor at a desk, facing a window of trees"
				{@attach parallax(0.2)}
			/>
			<div class="frame hero-photo-copy">
				<ul class={['hero-steps', stepsLeaving && 'is-leaving']}>
					{#each processSteps as step (step)}
						<li>{step}</li>
					{/each}
				</ul>
			</div>
		</div>
		<div class="frame hero-id" id="hero-identity">
			<img class="hero-avatar" src={profile.avatarImage} alt="Portrait of {profile.name}" />
			<h1>{profile.name}</h1>
			<p class="hero-role">Designer who builds</p>
			<div class={['scroll-cue', stepsLeaving && 'is-leaving']} aria-hidden="true">
				<span>Scroll for more</span>
				<span class="scroll-cue-arrows" aria-hidden="true">
					<svg viewBox="0 0 24 14" fill="none">
						<path
							d="M2 2.5 12 11.5 22 2.5"
							stroke="currentColor"
							stroke-width="2.4"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
					<svg viewBox="0 0 24 14" fill="none">
						<path
							d="M2 2.5 12 11.5 22 2.5"
							stroke="currentColor"
							stroke-width="2.4"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</span>
			</div>
		</div>
	</div>
	<div class="hero-tail" bind:this={nextSection} tabindex="-1">
		<div class="hero-shapes" aria-hidden="true" {@attach parallax(0.1)}>
			<div class="hero-shape hero-shape-dark"></div>
			<div class="hero-shape hero-shape-light"></div>
			<img class="hero-rings" src="/rings.svg" alt="" />
		</div>
		<div class="frame hero-more">
			<div class="hero-columns">
				<p>{profile.intro}</p>
				<p>{heroAside}</p>
			</div>
			<div class="hero-actions">
				<a class="btn hero-btn" id="hero-book" href="/contact">Book a Call</a>
				<a class="btn hero-btn" href="/#projects">Case studies</a>
			</div>
			<div id="hero-socials">
				<SocialLinks {profile} />
			</div>
		</div>
	</div>
	<div class="setup-note">
		<div class="frame">
			{#each setupNote as paragraph (paragraph)}
				<p>{paragraph}</p>
			{/each}
		</div>
		{#if data.contributions}
			<ContributionGraph year={data.contributions} href={profile.github} />
		{/if}
	</div>
</section>
</StackSection>

<ProjectShapes projects={data.projects} anchor="projects" />
