<script lang="ts">
	import SampleTakes from '#lib/components/SampleTakes.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { projectBriefs, projectListens, projectScreens } from '#lib/content';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const project = $derived(data.project);
	const brief = $derived(projectBriefs[project.slug]);
	const listen = $derived(projectListens[project.slug]);
	const screens = $derived(projectScreens[project.slug] ?? []);
	const website = $derived(brief?.website ?? project.url);
	const formats = $derived(brief?.formats ?? []);

	function back(event: MouseEvent) {
		const ref = document.referrer;
		if (!ref) return;
		try {
			const from = new URL(ref);
			if (from.origin !== location.origin) return;
			if (from.pathname !== '/' && from.pathname !== '/work') return;
			event.preventDefault();
			history.back();
		} catch {
			// Keep the link to the project list.
		}
	}
</script>

<Seo title="{project.title} • {data.profile.name}" description={project.summary} />

<article class="case-study">
	<section class="page-hero">
		<div class="container">
			<a class="back-link" href="/#projects" onclick={back}>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path
						d="M14.5 6.5 L8.5 12 L14.5 17.5"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
				Projects
			</a>
			<p class="eyebrow">{project.year} · {project.role}</p>
			<h1>{project.title}</h1>
			<p class="case-summary">{project.summary}</p>
			{#if formats.length > 0}
				<ul class="case-formats" aria-label="Formats">
					{#each formats as format (format)}
						<li>{format}</li>
					{/each}
				</ul>
			{/if}
			{#if website}
				<p class="case-site">
					<a href={website} rel="noreferrer" target="_blank">Website</a>
				</p>
			{/if}
		</div>
	</section>

	{#if brief}
		<section class="case-body">
			<div class="container">
				<div class="story-grid">
					<div>
						<h2>Problem</h2>
						<p>{brief.problem}</p>
					</div>
					<div>
						<h2>What is different</h2>
						<p>{brief.point}</p>
					</div>
					<div>
						<h2>Who it is for</h2>
						<p>{brief.audience}</p>
					</div>
				</div>
				{#if brief.stack.length > 0}
					<div class="case-stack">
						<h2>Stack</h2>
						<ul>
							{#each brief.stack as item (item)}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				{/if}
			</div>
		</section>
	{:else}
		<section class="case-body">
			<div class="container prose">
				<p>{project.body}</p>
			</div>
		</section>
	{/if}

	{#if listen}
		<SampleTakes {listen} />
	{/if}

	{#if screens.length > 0}
		<section class="case-screens">
			<div class="container">
				{#each screens as screen (screen.src)}
					<figure class={['case-shot', screen.kind === 'phone' && 'is-phone']}>
						<img src={screen.src} alt={screen.alt} />
						<figcaption>{screen.note}</figcaption>
					</figure>
				{/each}
			</div>
		</section>
	{/if}
</article>
