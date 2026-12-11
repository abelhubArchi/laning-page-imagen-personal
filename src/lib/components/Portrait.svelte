<script lang="ts">
	import { site } from '#lib/site.ts';
	import { href } from '#lib/links.ts';

	let { class: klass = '' }: { class?: string } = $props();
	const src = site.portrait ? (/^https?:/.test(site.portrait) ? site.portrait : href('/').replace(/\/$/, '/') + site.portrait) : '';
</script>

<figure class="portrait relative overflow-hidden rounded-[2rem] {klass}">
	{#if src}
		<img {src} alt="Retrato de {site.name}" class="h-full w-full object-cover" loading="lazy" decoding="async" />
	{:else}
		<!-- Marco provisional hasta tener el retrato real -->
		<div class="ph grid h-full w-full place-items-center">
			<svg viewBox="0 0 200 250" class="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
				<rect x="10" y="10" width="180" height="230" rx="14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width=".6" />
				<rect x="18" y="18" width="164" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width=".6" />
			</svg>
			<div class="relative flex flex-col items-center gap-4 text-center">
				<span class="display gold-text text-[clamp(5rem,12vw,9rem)] leading-none italic">HQ</span>
				<span class="hairline w-24"></span>
				<span class="font-mono text-[0.62rem] tracking-[0.35em] text-ivory/45 uppercase">Retrato · REEMPLAZAR</span>
			</div>
		</div>
	{/if}
	<figcaption class="sr-only">{site.name}</figcaption>
</figure>

<style>
	.ph {
		color: var(--color-gold);
		background:
			radial-gradient(120% 80% at 30% 15%, color-mix(in oklab, var(--color-gold) 16%, transparent), transparent 60%),
			radial-gradient(90% 70% at 80% 100%, color-mix(in oklab, var(--color-emerald-3) 35%, transparent), transparent 70%),
			linear-gradient(170deg, var(--color-emerald), var(--color-ink));
	}
</style>
