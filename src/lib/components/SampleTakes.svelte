<script lang="ts">
	import type { ProjectListen } from '#lib/content';

	let { listen }: { listen: ProjectListen } = $props();

	let audio: HTMLAudioElement | undefined;
	let active = $state(0);
	let playing = $state(false);
	let progress = $state(0);

	const take = $derived(listen.takes[active]);

	function bindAudio(node: HTMLAudioElement) {
		audio = node;
		return () => {
			node.pause();
			audio = undefined;
		};
	}

	function select(index: number) {
		const el = audio;
		if (!el) return;
		const same = index === active;
		if (same && !el.paused) {
			el.pause();
			return;
		}
		if (!same) {
			active = index;
			progress = 0;
			el.src = listen.takes[index].src;
		}
		void el.play();
	}

	function onTime() {
		const el = audio;
		if (!el || !Number.isFinite(el.duration) || el.duration === 0) return;
		progress = el.currentTime / el.duration;
	}

</script>

<section class="case-listen">
	<div class="container">
		<p class="case-kicker">{listen.kicker}</p>
		<h2>{listen.title}</h2>
		<p class="case-listen-lead">{listen.lead}</p>
		<div class="take-list" role="group" aria-label="{listen.title} samples">
			{#each listen.takes as item, index (item.src)}
				{@const on = index === active}
				{@const live = on && playing}
				<button
					type="button"
					class={['take', on && 'is-on', live && 'is-live']}
					aria-pressed={live}
					aria-label={live ? `Pause ${item.title}` : `Play ${item.title}`}
					onclick={() => select(index)}
				>
					<span class="take-label">{item.label}</span>
					<span class="take-title">
						{#if live}
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
								<rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
							</svg>
						{:else}
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M8 5.5v13l11-6.5z" fill="currentColor" />
							</svg>
						{/if}
						{item.title}
					</span>
					<span class="take-bar" aria-hidden="true">
						<span style:width={on ? `${progress * 100}%` : '0%'}></span>
					</span>
				</button>
			{/each}
		</div>
		<p class="take-note" aria-live="polite">{take.note}</p>
	</div>
	<audio
		{@attach bindAudio}
		preload="none"
		src={listen.takes[0].src}
		onplay={() => (playing = true)}
		onpause={() => (playing = false)}
		onended={() => {
			playing = false;
			progress = 1;
		}}
		ontimeupdate={onTime}
	></audio>
</section>
