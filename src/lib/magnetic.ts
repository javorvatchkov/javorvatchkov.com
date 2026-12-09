export function magnetic(strength = 0.28) {
	return (node: HTMLElement) => {
		const onMove = (event: PointerEvent) => {
			const box = node.getBoundingClientRect();
			const x = event.clientX - (box.left + box.width / 2);
			const y = event.clientY - (box.top + box.height / 2);
			node.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
		};

		const onLeave = () => {
			node.style.transform = '';
		};

		node.addEventListener('pointermove', onMove);
		node.addEventListener('pointerleave', onLeave);

		return () => {
			node.removeEventListener('pointermove', onMove);
			node.removeEventListener('pointerleave', onLeave);
		};
	};
}
