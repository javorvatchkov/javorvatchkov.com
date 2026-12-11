<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import StackSection from '#lib/components/StackSection.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const profile = $derived(data.profile);
</script>

<Seo title="Contact • {profile.name}" description="Let’s work together." />

<StackSection>
	<section class="page-hero">
		<div class="container">
			<p class="eyebrow">Contact</p>
			<h1>Let’s work together</h1>
		</div>
	</section>
</StackSection>

<StackSection>
<section class="section" style="padding-top: 0;">
	<div class="container medium">
		<p class="prose" style="margin-bottom: 2rem;">
			<a href="mailto:{profile.email}">{profile.email}</a>
			·
			<a href={profile.linkedin} rel="noreferrer" target="_blank">LinkedIn</a>
		</p>

		{#if form?.sent}
			<p class="notice">Thanks — I’ll get back to you.</p>
		{:else}
			<form class="form" method="POST">
				{#if form?.missing}
					<p class="notice">Please fill in every field.</p>
				{/if}
				{#if form?.error}
					<p class="notice">{form.error}</p>
				{/if}
				<label>
					Name
					<input name="name" value={form?.name ?? ''} required />
				</label>
				<label>
					Email
					<input name="email" type="email" value={form?.email ?? ''} required />
				</label>
				<label>
					Message
					<textarea name="message" required>{form?.message ?? ''}</textarea>
				</label>
				<button class="btn solid" type="submit">Send</button>
			</form>
		{/if}
	</div>
</section>
</StackSection>
