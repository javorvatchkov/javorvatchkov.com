<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import WorkList from '#lib/components/WorkList.svelte';
	import { magnetic } from '#lib/magnetic';
	import { processSteps } from '#lib/content';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);
</script>

<Seo title="{profile.name} • {profile.title}" description={profile.tagline} />

<section class="hero">
	<div class="hero-photo">
		<img src={profile.heroImage} alt="Javor at a desk, facing a window of trees" />
	</div>
	<div class="hero-intro">
		<img class="hero-avatar" src={profile.avatarImage} alt="Portrait of {profile.name}" />
		<div class="hero-text">
			<div class="hero-identity">
				<h1>{profile.name}</h1>
				<p class="hero-role">{profile.title}</p>
			</div>
			<p class="hero-bio">{profile.intro}</p>
		</div>
	</div>
	<ul class="hero-steps">
		{#each processSteps as step, i (step)}
			<li class={{ accent: i !== 1 }}>{step}</li>
		{/each}
	</ul>
</section>

<section class="section">
	<div class="container medium intro-grid">
		<h2>{profile.tagline}</h2>
		<div>
			<p>{profile.intro}</p>
			<a class="btn round" href="/about" {@attach magnetic(0.35)}>About me</a>
		</div>
	</div>
</section>

<section class="section" style="padding-top: 0;">
	<div class="container">
		<div class="work-head">
			<p class="eyebrow">Recent work</p>
			<p class="eyebrow">Building</p>
		</div>
		<WorkList projects={data.projects} />
		<ul class="process">
			{#each processSteps as step (step)}
				<li>{step}</li>
			{/each}
		</ul>
	</div>
</section>

<div class="center-btn">
	<a class="btn" href="/work">More work <small>{data.projects.length}</small></a>
</div>
