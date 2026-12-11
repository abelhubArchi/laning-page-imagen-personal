<script lang="ts">
	/** Tipografía gigante que se cruza en sentidos opuestos con el scroll */
	import { fx } from '#lib/fx.ts';

	const rows = [
		{ text: 'Audacia · Precisión · Audacia · Precisión ·', speed: '-0.5', cls: 'text-ivory' },
		{ text: 'Excelencia & Legado · Excelencia & Legado ·', speed: '0.5', cls: 'outline' },
		{ text: 'Criterio · Certeza · Criterio · Certeza ·', speed: '-0.35', cls: 'gold-text italic' }
	];
</script>

<section class="relative overflow-hidden bg-ink py-24 md:py-36" use:fx aria-hidden="true">
	<div class="flex flex-col gap-2 md:gap-4">
		{#each rows as r}
			<div class="flex justify-center whitespace-nowrap">
				<p class="display text-[clamp(3.5rem,11vw,11rem)] leading-[1] {r.cls}" data-parallax-x={r.speed}>{r.text}</p>
			</div>
		{/each}
	</div>
</section>

<style>
	.outline {
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-gold) 70%, transparent);
	}
</style>
