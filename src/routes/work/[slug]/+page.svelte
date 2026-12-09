<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const project = $derived(data.project);
</script>

<Seo title="{project.title} • {data.profile.name}" description={project.summary} />

<section class="page-hero">
	<div class="container">
		<p class="eyebrow">{project.year} · {project.role}</p>
		<h1>{project.title}</h1>
	</div>
</section>

<section class="section project-hero" style="padding-top: 0;">
	<div class="container">
		<img src={project.thumbnail} alt={project.title} />
		<div class="prose" style="margin-top: 2rem;">
			<p>{project.body}</p>
			{#if project.url}
				<p><a class="btn" href={project.url} rel="noreferrer" target="_blank">Visit</a></p>
			{/if}
		</div>
	</div>
</section>
