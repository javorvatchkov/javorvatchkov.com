<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		children,
		end = false,
		hold = '',
		label = '',
		lift = '',
		pin = 'end'
	}: {
		children: Snippet;
		end?: boolean;
		hold?: string;
		label?: string;
		lift?: string;
		pin?: 'start' | 'end';
	} = $props();

	function stack(node: HTMLElement) {
		const root = node.closest('.shell') ?? node.parentElement ?? document.body;
		root.querySelectorAll<HTMLElement>('.stack-item').forEach((item, index) => {
			item.style.zIndex = String(index + 1);
		});

		const pinned = node.querySelector<HTMLElement>('.stack-sticky');
		const dim = node.querySelector<HTMLElement>('.stack-shade');
		if (!pinned) return;

		let request = 0;

		const pinGap = () => {
			const bar = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0;
			const trail = document.querySelector('.section-trail')?.getBoundingClientRect().height ?? 0;
			return Math.round(bar + trail + 28 - 40);
		};

		const sync = () => {
			request = 0;
			const view = window.innerHeight;
			const wide = window.matchMedia('(min-width: 901px)').matches;
			const holdTop = !node.classList.contains('is-end') && pin === 'start' && wide;
			const spacer = node.querySelector<HTMLElement>('.stack-spacer');
			let nextTop = '0px';
			if (holdTop) {
				nextTop = `${pinGap()}px`;
				node.style.setProperty('--pin', nextTop);
				node.style.setProperty('--reel-lift', '40px');
			} else if (!node.classList.contains('is-end')) {
				let slack = 0;
				if (pin !== 'start' && spacer) {
					const raw = node.nextElementSibling
						? parseFloat(getComputedStyle(node.nextElementSibling).marginTop)
						: NaN;
					const overlap = Number.isFinite(raw) && raw < 0 ? Math.abs(raw) : view;
					const lead = node.querySelector<HTMLElement>('.stack-label')?.offsetHeight ?? 0;
					slack = Math.max(0, spacer.offsetHeight + lead - overlap);
				}
				const offset = Math.max(0, pinned.offsetHeight - view + slack);
				nextTop = `-${offset}px`;
				node.style.removeProperty('--pin');
			}
			if (pinned.style.top !== nextTop) pinned.style.top = nextTop;

			if (!dim || !spacer) return;
			const height = spacer.offsetHeight || view;
			const start = 2 * view - height;
			const amount = (start - spacer.getBoundingClientRect().top) / view;
			dim.style.opacity = String(Math.min(1, Math.max(0, amount)));
		};

		const requestSync = () => {
			if (request) return;
			request = requestAnimationFrame(sync);
		};

		sync();
		const observer = new ResizeObserver(requestSync);
		observer.observe(pinned);
		if (pin === 'start') {
			const bar = document.querySelector('.topbar');
			const trail = document.querySelector('.section-trail');
			if (bar) observer.observe(bar);
			if (trail) observer.observe(trail);
		}
		window.addEventListener('scroll', requestSync, { passive: true });
		window.addEventListener('resize', requestSync);

		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', requestSync);
			window.removeEventListener('resize', requestSync);
			if (request) cancelAnimationFrame(request);
		};
	}
</script>

<div class={['stack-item', end && 'is-end']} {@attach stack}>
	{#if end}
		<div class="stack-sticky">
			{@render children()}
		</div>
	{:else}
		<div class="stack-sticky">
			{@render children()}
			<div class="stack-shade"></div>
		</div>
		{#if label}
			<h2 class="stack-label" style:height={lift || undefined}>{label}</h2>
		{/if}
		<div class="stack-spacer" style:height={hold || undefined} aria-hidden="true"></div>
	{/if}
</div>
