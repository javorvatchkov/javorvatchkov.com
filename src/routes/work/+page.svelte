<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo title="Work • {data.profile.name}" description="Selected products and companies." />

<section class="page-hero">
	<div class="container">
		<p class="eyebrow">Work</p>
		<h1>Selected work</h1>
	</div>
</section>

<section class="section" style="padding-top: 0;">
	<div class="container tiles">
		{#each data.projects as project (project.slug)}
			<a href="/work/{project.slug}">
				<img src={project.thumbnail} alt="" />
				<h4>{project.title}</h4>
				<p>{project.role} · {project.year}</p>
			</a>
		{/each}
	</div>
</section>
