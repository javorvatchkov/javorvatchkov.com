<script lang="ts">
	import { page } from '$app/state';
	import { magnetic } from '#lib/magnetic';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import type { Profile } from '#lib/content';

	let { profile }: { profile: Profile } = $props();

	let open = $state(!true);
	let scrolled = $state(false);
	let showBrand = $state(page.url.pathname !== '/');
	let showSocials = $state(page.url.pathname !== '/');
	let showBook = $state(page.url.pathname !== '/');
	const path = $derived(page.url.pathname);

	const links = [
		{ href: '/#projects', label: 'Work' },
		{ href: '/about', label: 'About' },
		{ href: '/contact', label: 'Contact' }
	];

	function closeMenu() {
		open = !true;
	}

	function openMenu() {
		open = true;
	}

	function phone() {
		return window.matchMedia('(max-width: 740px)').matches;
	}

	function syncHeader(node?: HTMLElement) {
		if (node instanceof HTMLElement) {
			node.style.setProperty('--topbar-h', `${Math.round(node.offsetHeight)}px`);
		}
		scrolled = window.scrollY > 40;
		if (path !== '/' || phone()) {
			showBrand = true;
			showSocials = true;
			showBook = true;
			return;
		}

		const identity = document.getElementById('hero-identity');
		const socials = document.getElementById('hero-socials');
		const book = document.getElementById('hero-book');
		if (identity) showBrand = revealed(identity);
		if (socials) showSocials = revealed(socials);
		if (book) showBook = revealed(book);
	}

	function viewportHeight() {
		return window.visualViewport?.height ?? window.innerHeight;
	}

	function revealed(target: Element) {
		const limit = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
		const rect = target.getBoundingClientRect();
		if (rect.bottom <= limit + 1) return true;

		const view = viewportHeight();
		if (rect.top >= view - 1) return false;

		const next = target.closest('.stack-item')?.nextElementSibling;
		if (!(next instanceof HTMLElement)) return false;
		return next.getBoundingClientRect().top <= Math.min(rect.bottom, view) - 8;
	}

	function watchPage() {
		let observer: IntersectionObserver | undefined;
		const onView = () => syncHeader();
		const phoneQuery = window.matchMedia('(max-width: 740px)');
		phoneQuery.addEventListener('change', onView);
		window.visualViewport?.addEventListener('resize', onView);
		window.visualViewport?.addEventListener('scroll', onView);
		const frame = requestAnimationFrame(() => {
			if (path !== '/' || phone()) {
				showBrand = true;
				showSocials = true;
				showBook = true;
				return;
			}

			const identity = document.getElementById('hero-identity');
			const socials = document.getElementById('hero-socials');
			const book = document.getElementById('hero-book');
			showBrand = identity ? revealed(identity) : false;
			showSocials = socials ? revealed(socials) : false;
			showBook = book ? revealed(book) : false;

			observer = new IntersectionObserver(() => {
				const identityNow = document.getElementById('hero-identity');
				const socialsNow = document.getElementById('hero-socials');
				const bookNow = document.getElementById('hero-book');
				if (identityNow) showBrand = revealed(identityNow);
				if (socialsNow) showSocials = revealed(socialsNow);
				if (bookNow) showBook = revealed(bookNow);
			});

			if (identity) observer.observe(identity);
			if (socials) observer.observe(socials);
			if (book) observer.observe(book);
		});

		return () => {
			cancelAnimationFrame(frame);
			observer?.disconnect();
			phoneQuery.removeEventListener('change', onView);
			window.visualViewport?.removeEventListener('resize', onView);
			window.visualViewport?.removeEventListener('scroll', onView);
		};
	}
</script>

<svelte:window onscroll={syncHeader} onresize={syncHeader} />

{#key path}
	<span class="header-watch" {@attach watchPage}></span>
{/key}

{#snippet siteNav()}
	<nav>
		{#each links as link (link.href)}
			<a
				class="desk"
				href={link.href}
				aria-current={path === link.href ? 'page' : undefined}
				{@attach magnetic(0.18)}
			>
				{link.label}
			</a>
		{/each}
	</nav>
{/snippet}

<header class={['topbar', (path !== '/' || scrolled) && 'topbar-solid']} {@attach syncHeader}>
	<div class="frame topbar-row">
		<a class={['top-brand', path === '/' && !showBrand && 'is-hidden']} href="/" {@attach magnetic(0.18)}>
			<img src={profile.avatarImage} alt="" />
			<span class="top-id">
				<span class="top-name">{profile.name}</span>
				<span class="top-role">Designer who builds</span>
			</span>
		</a>
		{@render siteNav()}
		<div class="top-end">
			<div class={['top-socials', path === '/' && !showSocials && 'is-hidden']}>
				<SocialLinks {profile} compact />
			</div>
			<a
				class={['btn', 'hero-btn', 'top-book', path === '/' && !showBook && 'is-hidden']}
				href="/contact"
			>
				Book a Call
			</a>
			<a class="top-mail" href="mailto:{profile.email}">{profile.email}</a>
			<button class="menu-toggle" type="button" aria-label="Menu" onclick={openMenu}>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path
						d="M4 7h16M4 12h16M4 17h16"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
					/>
				</svg>
			</button>
		</div>
	</div>
</header>

{#if open}
	<div class="overlay" role="dialog" aria-label="Menu">
		<button class="close" type="button" onclick={closeMenu}>Close</button>
		<nav>
			<a href="/" onclick={closeMenu}>Home</a>
			{#each links as link (link.href)}
				<a href={link.href} onclick={closeMenu}>{link.label}</a>
			{/each}
		</nav>
		<div class="overlay-actions">
			<SocialLinks {profile} />
			<a class="btn hero-btn" href="/contact" onclick={closeMenu}>Book a Call</a>
			<a class="overlay-mail" href="mailto:{profile.email}" onclick={closeMenu}>{profile.email}</a>
		</div>
	</div>
{/if}
