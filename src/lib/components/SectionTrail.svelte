<script lang="ts">
	type TrailItem = {
		id: string;
		name: string;
		color: string;
		ink: string;
	};

	let items = $state<TrailItem[]>([]);
	let activeId = $state('');

	function inkFor(color: string) {
		const hex = color.replace('#', '');
		if (hex.length < 6) return '#fff';
		const r = Number.parseInt(hex.slice(0, 2), 16);
		const g = Number.parseInt(hex.slice(2, 4), 16);
		const b = Number.parseInt(hex.slice(4, 6), 16);
		const luminance = (r * 299 + g * 587 + b * 114) / 1000;
		return luminance > 165 ? '#102226' : '#fff';
	}

	function pageTop(node: HTMLElement) {
		let top = 0;
		let current: HTMLElement | null = node;
		while (current) {
			top += current.offsetTop;
			current = current.offsetParent as HTMLElement | null;
		}
		return top;
	}

	function sync(node: HTMLElement) {
		const bar = document.querySelector('.topbar');
		const limit = bar?.getBoundingClientRect().bottom ?? 0;
		node.style.top = `${limit}px`;

		const view = window.innerHeight;
		const line = limit + 1;
		const next: TrailItem[] = [];
		let active = '';

		for (const section of document.querySelectorAll<HTMLElement>('[data-trail]')) {
			if (!section.id) continue;
			const block = section.closest<HTMLElement>('.stack-item') ?? section;
			const start = block.getBoundingClientRect().top;
			if (start > line) continue;

			const color = section.dataset.trailColor || '#00a3ff';
			next.push({
				id: section.id,
				name: section.dataset.trail || 'Section',
				color,
				ink: inkFor(color)
			});

			const following = block.nextElementSibling;
			const end =
				following instanceof HTMLElement ? following.getBoundingClientRect().top : view + 1;
			if (end > line) active = section.id;
		}

		const signature = `${next.map((item) => item.id).join('|')}:${active}`;
		const current = `${items.map((item) => item.id).join('|')}:${activeId}`;
		if (signature !== current) {
			items = next;
			activeId = active;
		}
	}

	function watch(node: HTMLElement) {
		let request = 0;
		const requestSync = () => {
			if (request) return;
			request = requestAnimationFrame(() => {
				request = 0;
				sync(node);
			});
		};

		requestSync();
		window.addEventListener('scroll', requestSync, { passive: true });
		window.addEventListener('resize', requestSync);
		const observer = new ResizeObserver(requestSync);
		observer.observe(document.body);
		const bar = document.querySelector('.topbar');
		if (bar) observer.observe(bar);

		return () => {
			window.removeEventListener('scroll', requestSync);
			window.removeEventListener('resize', requestSync);
			observer.disconnect();
			if (request) cancelAnimationFrame(request);
		};
	}

	function jump(event: MouseEvent, id: string) {
		event.preventDefault();
		const target = document.getElementById(id);
		if (!target) return;
		const bar = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({
			top: Math.max(0, pageTop(target) - bar - 8),
			behavior: reduce ? 'auto' : 'smooth'
		});
	}
</script>

<nav class={['section-trail', items.length > 0 && 'is-on']} aria-label="Sections" {@attach watch}>
	{#each items as item (item.id)}
		<a
			class={['section-pill', item.id === activeId && 'is-current']}
			href="#{item.id}"
			style:--pill={item.color}
			style:--ink={item.ink}
			aria-current={item.id === activeId ? 'true' : undefined}
			onclick={(event) => jump(event, item.id)}
		>
			{item.name}
		</a>
	{/each}
</nav>
