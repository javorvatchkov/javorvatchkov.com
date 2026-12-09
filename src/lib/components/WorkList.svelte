<script lang="ts">
	import type { Project } from '#lib/content';

	let { projects }: { projects: Project[] } = $props();

	let hover = $state<Project | null>(null);
	let x = $state(0);
	let y = $state(0);

	function onMove(event: PointerEvent, project: Project) {
		hover = project;
		x = event.clientX;
		y = event.clientY;
	}
</script>

<ul class="work-list">
	{#each projects as project (project.slug)}
		<li>
			<a
				href="/work/{project.slug}"
				onpointermove={(event) => onMove(event, project)}
				onpointerleave={() => (hover = null)}
			>
				<h4>{project.title}</h4>
				<p>{project.role}</p>
			</a>
		</li>
	{/each}
</ul>

<div
	class={['preview', hover && 'visible']}
	style:left="{x}px"
	style:top="{y}px"
	style:background={hover?.color ?? '#111'}
>
	{#if hover}
		<img src={hover.thumbnail} alt="" />
	{/if}
</div>
