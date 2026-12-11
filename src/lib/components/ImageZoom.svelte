<script lang="ts">
	let {
		src,
		alt,
		open = false,
		onclose
	}: {
		src: string;
		alt: string;
		open?: boolean;
		onclose: () => void;
	} = $props();

	const minScale = 1;
	const maxScale = 5;

	let scale = $state(1);
	let x = $state(0);
	let y = $state(0);
	let panning = $state(false);

	let stageEl: HTMLDivElement | null = null;
	let imgEl: HTMLImageElement | null = null;

	let points: { id: number; x: number; y: number }[] = [];
	let pinchDist = 1;
	let pinchScale = 1;
	let moved = false;
	let downAt = { x: 0, y: 0 };
	let panOrigin = { x: 0, y: 0, px: 0, py: 0 };

	function reset() {
		scale = 1;
		x = 0;
		y = 0;
		panning = false;
		points = [];
		moved = false;
	}

	function close() {
		reset();
		onclose();
	}

	function clampPan() {
		const img = imgEl;
		const stage = stageEl;
		if (!img || !stage || scale <= 1) {
			x = 0;
			y = 0;
			return;
		}
		const extraX = Math.max(0, (img.offsetWidth * scale - stage.clientWidth) / 2);
		const extraY = Math.max(0, (img.offsetHeight * scale - stage.clientHeight) / 2);
		x = Math.min(extraX, Math.max(-extraX, x));
		y = Math.min(extraY, Math.max(-extraY, y));
	}

	function applyZoom(next: number, clientX: number, clientY: number) {
		const stage = stageEl;
		if (!stage) return;
		const clamped = Math.min(maxScale, Math.max(minScale, next));
		const rect = stage.getBoundingClientRect();
		const cx = clientX - (rect.left + rect.width / 2);
		const cy = clientY - (rect.top + rect.height / 2);
		const ratio = clamped / scale;
		x = cx - (cx - x) * ratio;
		y = cy - (cy - y) * ratio;
		scale = clamped;
		clampPan();
	}

	function remember(id: number, clientX: number, clientY: number) {
		const index = points.findIndex((point) => point.id === id);
		const next = { id, x: clientX, y: clientY };
		if (index === -1) points.push(next);
		else points[index] = next;
	}

	function pair() {
		const dx = points[0].x - points[1].x;
		const dy = points[0].y - points[1].y;
		return {
			dist: Math.hypot(dx, dy) || 1,
			midX: (points[0].x + points[1].x) / 2,
			midY: (points[0].y + points[1].y) / 2
		};
	}

	function onPointerDown(event: PointerEvent) {
		if ((event.target as HTMLElement).closest('button')) return;
		stageEl?.setPointerCapture(event.pointerId);
		remember(event.pointerId, event.clientX, event.clientY);
		moved = false;
		downAt = { x: event.clientX, y: event.clientY };
		if (points.length === 2) {
			const start = pair();
			pinchDist = start.dist;
			pinchScale = scale;
		} else {
			panOrigin = { x, y, px: event.clientX, py: event.clientY };
			panning = scale > 1;
		}
	}

	function onPointerMove(event: PointerEvent) {
		if (!points.some((point) => point.id === event.pointerId)) return;
		remember(event.pointerId, event.clientX, event.clientY);
		if (Math.hypot(event.clientX - downAt.x, event.clientY - downAt.y) > 8) moved = true;
		if (points.length >= 2) {
			const now = pair();
			applyZoom(pinchScale * (now.dist / pinchDist), now.midX, now.midY);
			return;
		}
		if (scale > 1) {
			x = panOrigin.x + (event.clientX - panOrigin.px);
			y = panOrigin.y + (event.clientY - panOrigin.py);
			clampPan();
		}
	}

	function onPointerUp(event: PointerEvent) {
		points = points.filter((point) => point.id !== event.pointerId);
		panning = false;
		if (points.length === 1) {
			panOrigin = { x, y, px: points[0].x, py: points[0].y };
		}
	}

	function onStageKey(event: KeyboardEvent) {
		const stage = stageEl;
		if (!stage) return;
		const rect = stage.getBoundingClientRect();
		const midX = rect.left + rect.width / 2;
		const midY = rect.top + rect.height / 2;
		if (event.key === '+' || event.key === '=' || event.key === 'ArrowUp' || event.key === 'ArrowRight') {
			event.preventDefault();
			applyZoom(scale * 1.15, midX, midY);
		} else if (
			event.key === '-' ||
			event.key === '_' ||
			event.key === 'ArrowDown' ||
			event.key === 'ArrowLeft'
		) {
			event.preventDefault();
			applyZoom(scale / 1.15, midX, midY);
		} else if (event.key === 'Home') {
			event.preventDefault();
			scale = 1;
			x = 0;
			y = 0;
		}
	}

	function onStageClick(event: MouseEvent) {
		if (moved) {
			moved = false;
			return;
		}
		if ((event.target as HTMLElement).closest('button')) return;
		const img = imgEl;
		if (!img) {
			close();
			return;
		}
		const rect = img.getBoundingClientRect();
		const inside =
			event.clientX >= rect.left &&
			event.clientX <= rect.right &&
			event.clientY >= rect.top &&
			event.clientY <= rect.bottom;
		if (!inside) close();
	}

	function onKey(event: KeyboardEvent) {
		if (open && event.key === 'Escape') close();
	}

	function stage(node: HTMLDivElement) {
		stageEl = node;
		const onWheel = (event: WheelEvent) => {
			event.preventDefault();
			applyZoom(scale * Math.exp(-event.deltaY * 0.0016), event.clientX, event.clientY);
		};
		node.addEventListener('wheel', onWheel, { passive: false });
		return () => {
			node.removeEventListener('wheel', onWheel);
			stageEl = null;
		};
	}

	function shot(node: HTMLImageElement) {
		imgEl = node;
		return () => {
			imgEl = null;
		};
	}

	function focusClose(node: HTMLButtonElement) {
		node.focus();
	}

	$effect(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previous;
		};
	});
</script>

<svelte:window onkeydown={onKey} />

{#if open}
	<div class="zoom" role="dialog" aria-modal="true" aria-label={alt}>
		<div
			class={['zoom-stage', panning && 'is-panning', scale > 1 && 'can-pan']}
			role="slider"
			tabindex="0"
			aria-valuemin={minScale}
			aria-valuemax={maxScale}
			aria-valuenow={scale}
			aria-valuetext={`${scale.toFixed(1)} times`}
			aria-label="Image zoom. Pinch or scroll to zoom, drag to pan, tap outside to close."
			{@attach stage}
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={onPointerUp}
			onpointercancel={onPointerUp}
			onclick={onStageClick}
			onkeydown={onStageKey}
		>
			<img
				{@attach shot}
				{src}
				{alt}
				draggable="false"
				style:transform="translate3d({x}px, {y}px, 0) scale({scale})"
			/>
		</div>
		<button class="zoom-close" type="button" aria-label="Close image" {@attach focusClose} onclick={close}>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" />
			</svg>
		</button>
	</div>
{/if}

<style>
	.zoom {
		position: fixed;
		inset: 0;
		z-index: 80;
		background: rgb(2 4 12 / 0.94);
	}

	.zoom-stage {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		overflow: hidden;
		touch-action: none;
	}

	.zoom-stage.can-pan {
		cursor: grab;
	}

	.zoom-stage.is-panning {
		cursor: grabbing;
	}

	img {
		max-width: min(96vw, 1600px);
		max-height: 92vh;
		width: auto;
		height: auto;
		transform-origin: center center;
		user-select: none;
		-webkit-user-drag: none;
		pointer-events: none;
	}

	.zoom-close {
		position: absolute;
		top: max(0.85rem, env(safe-area-inset-top));
		right: max(0.85rem, env(safe-area-inset-right));
		z-index: 2;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 999px;
		background: rgb(255 255 255 / 0.16);
		color: #fff;
	}

	.zoom-close svg {
		width: 1.15rem;
		height: 1.15rem;
	}

	.zoom-close:hover {
		background: #fff;
		color: #141517;
	}
</style>
