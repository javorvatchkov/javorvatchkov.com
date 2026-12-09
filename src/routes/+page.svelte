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
	<div class="hanger">
		<p>Located in the {profile.location}</p>
		<div class="globe" aria-hidden="true">
			<span></span>
			<i></i>
			<b></b>
		</div>
	</div>
	<div class="hero-copy">
		<div class="arrow" aria-hidden="true">↘</div>
		<h4><span>Builder</span> Design Engineer</h4>
	</div>
	<div class="big-name">
		<h1>{profile.name}—</h1>
	</div>
	<div class="white-cap"></div>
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
