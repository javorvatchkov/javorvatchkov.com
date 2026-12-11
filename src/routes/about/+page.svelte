<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import StackSection from '#lib/components/StackSection.svelte';
	import { processSteps } from '#lib/content';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);
</script>

<Seo title="About • {profile.name}" description={profile.about} />

<StackSection>
	<section class="page-hero">
		<div class="container">
			<p class="eyebrow">About</p>
			<h1>{profile.title}</h1>
		</div>
	</section>
</StackSection>

<StackSection>
<section class="section" style="padding-top: 0;">
	<div class="container medium">
		<div class="prose">
			<p>{profile.about}</p>
			<p>{profile.intro}</p>
		</div>
		<ul class="process">
			{#each processSteps as step (step)}
				<li>{step}</li>
			{/each}
		</ul>
	</div>
</section>
</StackSection>
