<script lang="ts">
	import type { ContributionDay, ContributionYear } from '#lib/github';

	let { year, href }: { year: ContributionYear; href: string } = $props();

	const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

	const columns = $derived.by(() => {
		const first = new Date(`${year.days[0].date}T00:00:00Z`);
		const cells: (ContributionDay | null)[] = [
			...Array.from({ length: first.getUTCDay() }, () => null),
			...year.days
		];
		while (cells.length % 7 !== 0) cells.push(null);
		const weeks: (ContributionDay | null)[][] = [];
		for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
		return weeks;
	});

	const monthLabels = $derived.by(() => {
		const labels = columns.map(() => '');
		let previous = -4;
		columns.forEach((week, index) => {
			const present = week.filter((day) => day !== null);
			if (present.length === 0) return;
			const startsMonth = index === 0 || present.some((day) => Number(day.date.slice(8, 10)) === 1);
			if (!startsMonth || index - previous < 3) return;
			const sample = present.find((day) => Number(day.date.slice(8, 10)) === 1) ?? present[0];
			labels[index] = monthNames[new Date(`${sample.date}T00:00:00Z`).getUTCMonth()];
			previous = index;
		});
		return labels;
	});

	const cells = $derived(columns.flat());

	function showLatest(node: HTMLElement) {
		let signature = '';
		const pin = () => {
			const next = `${node.clientWidth}:${node.scrollWidth}`;
			if (next === signature) return;
			signature = next;
			node.scrollLeft = node.scrollWidth;
		};
		pin();
		const observer = new ResizeObserver(pin);
		observer.observe(node);
		const chart = node.firstElementChild;
		if (chart) observer.observe(chart);
		return () => observer.disconnect();
	}

	function tip(day: ContributionDay) {
		const when = new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			timeZone: 'UTC'
		});
		const noun = day.count === 1 ? 'contribution' : 'contributions';
		return `${day.count} ${noun} on ${when}`;
	}
</script>

<figure class="contrib">
	<p class="contrib-caption">
		<a href={href} rel="noreferrer" target="_blank">{year.total} contributions in the last year</a>
	</p>
	<div class="contrib-scroll" {@attach showLatest}>
		<div class="contrib-chart">
			<div class="contrib-months" aria-hidden="true">
				{#each monthLabels as label, index (index)}
					<span>{label}</span>
				{/each}
			</div>
			<div class="contrib-grid">
				{#each cells as day, index (day?.date ?? `empty-${index}`)}
					{#if day}
						<span class="contrib-cell" data-level={day.level} title={tip(day)}></span>
					{:else}
						<span class="contrib-cell is-empty"></span>
					{/if}
				{/each}
			</div>
			<div class="contrib-legend" aria-hidden="true">
				<span>Less</span>
				{#each [0, 1, 2, 3, 4] as level (level)}
					<i class="contrib-cell" data-level={level}></i>
				{/each}
				<span>More</span>
			</div>
		</div>
	</div>
</figure>
