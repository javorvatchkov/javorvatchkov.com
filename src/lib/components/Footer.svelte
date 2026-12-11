<script lang="ts">
	import type { Profile } from '#lib/content';
	import { magnetic } from '#lib/magnetic';
	import StackSection from '#lib/components/StackSection.svelte';
	import { SvelteDate } from 'svelte/reactivity';

	let { profile }: { profile: Profile } = $props();

	const now = new SvelteDate();
	const formatter = new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Europe/Amsterdam',
		hour: '2-digit',
		minute: '2-digit',
		hour12: true
	});

	$effect(() => {
		const id = setInterval(() => {
			now.setTime(Date.now());
		}, 1000);
		return () => clearInterval(id);
	});
</script>

<StackSection end>
<footer class="footer">
	<div class="container medium">
		<h2>
			<img class="avatar" src={profile.avatarImage} alt="" />
			<span>Let’s work</span>
			<span>together</span>
		</h2>
		<div class="footer-line"></div>
		<div class="footer-actions">
			<a class="btn" href="mailto:{profile.email}" {@attach magnetic(0.2)}>{profile.email}</a>
			<a class="btn round" href="/contact" {@attach magnetic(0.35)}>Get in touch</a>
		</div>
		<div class="meta">
			<div>
				<p class="eyebrow">Version</p>
				<p>2026 © Edition</p>
			</div>
			<div>
				<p class="eyebrow">Local time</p>
				<p>{formatter.format(now)} AMS</p>
			</div>
			<div class="socials">
				<a href={profile.linkedin} rel="noreferrer" target="_blank">LinkedIn</a>
				<a href={profile.github} rel="noreferrer" target="_blank">GitHub</a>
			</div>
		</div>
	</div>
</footer>
</StackSection>
