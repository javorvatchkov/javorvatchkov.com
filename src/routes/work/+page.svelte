<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import ProjectShapes from '#lib/components/ProjectShapes.svelte';
	import StackSection from '#lib/components/StackSection.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo title="Work • {data.profile.name}" description="Selected products and companies." />

<StackSection>
	<section class="page-hero">
		<div class="container">
			<p class="eyebrow">Work</p>
			<h1>Selected work</h1>
		</div>
	</section>
</StackSection>

<ProjectShapes projects={data.projects} />
