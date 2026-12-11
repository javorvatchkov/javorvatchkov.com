export function parallax(strength = 0.18, scale = 1) {
	return (node: HTMLElement) => {
		const frame = node.parentElement ?? node;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
		let request = 0;

		const update = () => {
			request = 0;
			if (reduce.matches) {
				node.style.transform = '';
				return;
			}

			const rect = frame.getBoundingClientRect();
			const view = window.innerHeight;
			const progress = (view - rect.top) / (rect.height + view);
			const clamped = Math.min(1, Math.max(0, progress));
			const y = (clamped - 0.5) * rect.height * strength;
			const zoom = scale === 1 ? '' : ` scale(${scale})`;
			node.style.transform = `translate3d(0, ${y}px, 0)${zoom}`;
		};

		const requestUpdate = () => {
			if (request) return;
			request = requestAnimationFrame(update);
		};

		update();
		window.addEventListener('scroll', requestUpdate, { passive: true });
		window.addEventListener('resize', requestUpdate);
		reduce.addEventListener('change', requestUpdate);

		return () => {
			window.removeEventListener('scroll', requestUpdate);
			window.removeEventListener('resize', requestUpdate);
			reduce.removeEventListener('change', requestUpdate);
			if (request) cancelAnimationFrame(request);
		};
	};
}
