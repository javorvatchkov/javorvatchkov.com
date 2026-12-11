<script lang="ts">
	import { projectBeats, projectBriefs, projectScreens, type Project } from '#lib/content';
	import ImageZoom from '#lib/components/ImageZoom.svelte';
	import StackSection from '#lib/components/StackSection.svelte';

	let { projects, anchor = '' }: { projects: Project[]; anchor?: string } = $props();
	let viewer = $state<{ src: string; alt: string } | null>(null);

	function reveal(section: HTMLElement) {
		const track = section.querySelector<HTMLElement>('.project-reveal-track');
		const sticky = section.querySelector<HTMLElement>('.project-reveal-sticky');
		const visual = section.querySelector<HTMLElement>('.project-shape-visual');
		if (!track || !sticky || !visual) return;

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
		const images = [...visual.querySelectorAll('img')];
		let frame = 0;

		const chromeHeight = () => {
			const bar = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0;
			const trail = document.querySelector('.section-trail')?.getBoundingClientRect().height ?? 0;
			return Math.round(bar + trail);
		};

		const offscreenX = () => {
			let left = 0;
			let node: HTMLElement | null = visual;
			while (node) {
				left += node.offsetLeft;
				const parent: Element | null = node.offsetParent;
				node = parent instanceof HTMLElement ? parent : null;
			}
			return Math.max(window.innerWidth * 0.34, window.innerWidth - left + 32);
		};

		const measure = () => {
			section.style.setProperty('--chrome', `${chromeHeight()}px`);
			if (reduce.matches) {
				track.style.height = '';
				visual.style.transform = '';
			}
		};

		const beats = () => visual.querySelectorAll<HTMLElement>('.project-beat');

		const syncBeats = () => {
			const frames = beats();
			if (frames.length < 2) return;
			if (reduce.matches) {
				visual.dataset.beat = '0';
				frames.forEach((beat) => {
					beat.classList.add('is-active');
					beat.removeAttribute('aria-hidden');
				});
				return;
			}
			const item = section.closest<HTMLElement>('.stack-item');
			let index = 0;
			if (item) {
				const total = Math.max(1, item.offsetHeight - window.innerHeight);
				const reel = Math.max(1, total - window.innerHeight);
				const scrolled = Math.min(reel, Math.max(0, -item.getBoundingClientRect().top));
				const progress = scrolled / reel;
				index = Math.min(frames.length - 1, Math.floor(progress * frames.length));
			}
			if (visual.dataset.beat === String(index)) return;
			visual.dataset.beat = String(index);
			frames.forEach((beat, i) => {
				const on = i === index;
				beat.classList.toggle('is-active', on);
				if (on) beat.removeAttribute('aria-hidden');
				else beat.setAttribute('aria-hidden', 'true');
			});
		};

		const update = () => {
			frame = 0;
			syncBeats();
			if (reduce.matches) {
				visual.style.transform = '';
				return;
			}
			const chrome = chromeHeight();
			const top = track.getBoundingClientRect().top;
			const start = window.innerHeight * 1.55;
			const end = chrome + 12;
			const progress = Math.min(1, Math.max(0, (start - top) / Math.max(1, start - end)));
			if (progress >= 1) {
				visual.style.transform = '';
				return;
			}
			const x = (1 - progress) * offscreenX();
			const y = (1 - progress) * window.innerHeight * 0.18;
			visual.style.transform = `translate3d(${x}px, ${y}px, 0)`;
		};

		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(update);
		};

		const onResize = () => {
			measure();
			onScroll();
		};

		measure();
		update();

		const observer = new ResizeObserver(onResize);
		observer.observe(sticky);
		const trail = document.querySelector('.section-trail');
		if (trail) observer.observe(trail);
		for (const image of images) image.addEventListener('load', onResize);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onResize);
		reduce.addEventListener('change', onResize);

		return () => {
			observer.disconnect();
			for (const image of images) image.removeEventListener('load', onResize);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onResize);
			reduce.removeEventListener('change', onResize);
			if (frame) cancelAnimationFrame(frame);
		};
	}
</script>

{#each projects as project, i (project.slug)}
	{@const brief = projectBriefs[project.slug]}
	{@const formats = brief?.formats ?? []}
	{@const website = brief?.website ?? project.url}
	{@const lead = projectScreens[project.slug]?.[0]}
	{@const beats = projectBeats[project.slug] ?? []}
	<StackSection hold={beats.length > 1 ? '280svh' : ''} pin={beats.length > 1 ? 'start' : 'end'}>
		<section
			class={['project-section', beats.length > 1 && 'is-reel']}
			id={i === 0 && anchor ? anchor : project.slug}
			data-trail={project.title}
			data-trail-color={project.color}
			{@attach reveal}
		>
			<div class="project-reveal-track">
				<div class="project-reveal-sticky">
					<article class={['project-shape', i % 2 === 1 && 'flip']} style:--shape={project.color}>
						<div class="project-shape-band">
							<div class="frame">
								<div class="project-shape-copy">
									{#if project.slug === 'sculptro'}
										<p class="award-pill">
											<svg class="award-mark" viewBox="0 0 141 157" aria-hidden="true">
												<path
													d="M40.1445 68.1949C32.1663 76.4654 27.7573 87.5397 27.868 99.0306C27.9195 110.664 32.3649 121.554 40.4166 129.757C44.3207 133.773 48.9951 136.96 54.1598 139.127C59.3246 141.295 64.8735 142.398 70.4746 142.37C81.8295 142.32 92.441 137.765 100.42 129.491C116.876 112.442 116.754 84.8334 100.148 67.9297C96.2475 63.9083 91.5739 60.7177 86.4083 58.5499C81.2426 56.3821 75.6918 55.282 70.0898 55.3158C59.2358 55.3637 48.3448 59.6422 40.1445 68.1949ZM83.8951 80.7149L78.1063 90.8154C80.7664 92.2818 82.9875 94.4309 84.541 97.0411C86.0944 99.6514 86.924 102.629 86.9444 105.666C86.9613 110.168 85.191 114.493 82.0221 117.691C78.8532 120.889 74.5447 122.699 70.0426 122.723C66.5472 122.726 63.1357 121.653 60.2709 119.65C57.4062 117.648 55.227 114.812 54.0291 111.528C53.7847 110.861 53.6752 110.151 53.7067 109.441C53.7383 108.731 53.9103 108.034 54.2128 107.391C54.5154 106.748 54.9425 106.171 55.4694 105.694C55.9963 105.217 56.6126 104.849 57.2826 104.612C58.6315 104.132 60.1153 104.205 61.4108 104.814C62.7063 105.424 63.7085 106.52 64.1992 107.865C64.628 109.056 65.4156 110.085 66.4536 110.811C67.4915 111.536 68.7287 111.921 69.9948 111.914C73.3902 111.899 76.1499 109.109 76.1349 105.714C76.1199 102.319 73.3357 99.5588 69.9403 99.5738C68.498 99.5802 67.1123 99.0134 66.0879 97.998C65.0636 96.9827 64.4845 95.602 64.4781 94.1597C64.4781 92.9433 64.8931 91.7634 65.6545 90.8148L69.808 83.499L61.9987 83.5335C60.5871 83.4946 59.2459 82.9081 58.259 81.898C57.2721 80.888 56.7167 79.5336 56.7105 78.1214C56.7043 76.7093 57.2476 75.3501 58.2255 74.3313C59.2035 73.3126 60.5394 72.7142 61.9506 72.6628L79.1612 72.5868C80.1143 72.5804 81.0522 72.8264 81.8794 73.2998C82.7066 73.7733 83.3938 74.4572 83.8711 75.2823C84.3494 76.1068 84.6033 77.0422 84.6075 77.9954C84.6117 78.9485 84.3661 79.8862 83.8951 80.7149Z"
													fill="currentColor"
												/>
												<path
													d="M70.0118 27.9005L56.2757 5.54582C54.3689 2.32581 50.9649 0.392665 47.2356 0.409148L10.5546 0.571275C2.48367 0.606948 -2.54315 9.31255 1.43982 16.3084C8.84257 29.2714 19.2584 40.2609 31.8063 48.3473C33.7835 49.8692 35.9763 51.0619 38.3011 51.9032C23.7801 62.2984 14.3104 79.5957 14.3968 99.1329C14.5366 130.765 39.6698 156.298 70.5342 156.162C101.399 156.025 126.305 130.271 126.165 98.6389C126.079 79.1184 116.479 61.9276 101.889 51.65C104.247 50.7727 106.46 49.5451 108.452 48.0085C120.94 39.8265 131.245 28.7598 138.534 15.7025C142.4 8.67191 137.296 0.011087 129.225 0.0467599L92.5441 0.208887C88.8148 0.225371 85.4281 2.18853 83.5498 5.42527L70.0118 27.9005ZM70.0279 41.6101C69.4267 41.6128 68.8275 41.6247 68.2301 41.6459L88.3438 8.25958L88.3659 8.22052C88.7886 7.47852 89.4 6.8615 90.1381 6.43203C90.8762 6.00255 91.7148 5.7759 92.5687 5.77505L129.25 5.61292C130.118 5.61153 130.972 5.83592 131.728 6.26408C132.483 6.69223 133.114 7.30944 133.559 8.05516C134.005 8.80088 134.248 9.64948 134.266 10.5177C134.284 11.386 134.077 12.244 133.663 13.0077C126.831 25.2588 117.133 35.6724 105.398 43.3575L105.22 43.4696L105.049 43.6039C102.151 45.8517 98.6624 47.2092 95.0075 47.5113C87.2689 43.5854 78.7053 41.5623 70.0279 41.6101ZM35.7613 134.663C26.4209 125.184 21.1857 112.41 21.1875 99.1029C21.128 85.6328 26.193 72.975 35.4464 63.4158C39.936 58.7347 45.3212 55.0045 51.2816 52.4468C57.2421 49.8891 63.656 48.5563 70.1419 48.5277C76.6279 48.499 83.0534 49.7751 89.0362 52.2799C95.019 54.7848 100.437 58.4673 104.968 63.1085C124.202 82.6724 124.343 114.622 105.283 134.355C95.9736 143.915 83.6398 149.202 70.5593 149.259C57.4232 149.317 45.0432 144.14 35.7613 134.663Z"
													fill="currentColor"
												/>
											</svg>
											Winner - 3rd place at Stability.ai hackatlon - ADE 2026
										</p>
									{/if}
									<h2 class={{ 'is-sculptro': project.slug === 'sculptro' }}>{project.title}</h2>
									<div class="project-links">
										{#if website}
											<a href={website} rel="noreferrer" target="_blank">Website</a>
										{/if}
										<a href="/work/{project.slug}">Case study</a>
									</div>
									<p>{project.summary}</p>
									{#if formats.length > 0}
										<ul class="project-formats" aria-label="Formats">
											{#each formats as format (format)}
												<li class={{ 'has-marks': project.slug === 'sculptro' }}>
													{#if project.slug === 'sculptro' && format === 'Desktop app'}
														<span class="format-marks" aria-hidden="true">
															<svg class="format-mark" viewBox="0 0 24 24">
																<path
																	fill="currentColor"
																	d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
																/>
															</svg>
															<svg class="format-mark" viewBox="0 0 24 24">
																<path
																	fill="currentColor"
																	d="M3 5.1 10.6 4v7.1H3V5.1zm8.3-1.2L21 2.6v8.5h-9.7V3.9zM3 12.8h7.6V20L3 18.8v-6zm8.3.1H21V21.4l-9.7-1.4v-7.1z"
																/>
															</svg>
														</span>
													{:else if project.slug === 'sculptro' && format === 'Plugin'}
														<span class="vst-logo" aria-hidden="true">VST</span>
													{/if}
													{format}
												</li>
											{/each}
										</ul>
									{/if}
								</div>
							</div>
						</div>
						<button
							class={['frame project-shape-visual', beats.length > 1 && 'has-reel']}
							type="button"
							aria-label="View {project.title} larger"
							data-beat="0"
							onclick={(event) => {
								const shot = (event.target as HTMLElement).closest('.project-beat');
								const image = shot?.querySelector('img');
								viewer = {
									src: image?.getAttribute('src') ?? lead?.src ?? project.thumbnail,
									alt: image?.alt || lead?.alt || `${project.title} preview`
								};
							}}
						>
							{#if beats.length > 1}
								<div class="project-reel">
									{#each beats as beat, index (beat.src)}
										<figure
											class={['project-beat', index === 0 && 'is-active']}
											aria-hidden={index === 0 ? undefined : true}
										>
											<div class="project-shape-shot">
												<img src={beat.src} alt={beat.alt} />
											</div>
											<figcaption>
												<p class="project-beat-title">{beat.title}</p>
												{#if beat.note}
													<p class="project-beat-note">{beat.note}</p>
												{/if}
											</figcaption>
										</figure>
									{/each}
								</div>
							{:else}
								<div class={['project-shape-shot', lead?.kind === 'phone' && 'is-phone']}>
									<img
										src={lead?.src ?? project.thumbnail}
										alt={lead?.alt ?? `${project.title} preview`}
									/>
								</div>
							{/if}
						</button>
					</article>
				</div>
			</div>
		</section>
	</StackSection>
{/each}

<ImageZoom
	open={viewer !== null}
	src={viewer?.src ?? ''}
	alt={viewer?.alt ?? ''}
	onclose={() => (viewer = null)}
/>
