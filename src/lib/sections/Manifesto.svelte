<script lang="ts">
	import { site } from '#lib/site.ts';
	import { fx } from '#lib/fx.ts';
	import Portrait from '#lib/components/Portrait.svelte';
</script>

<section class="on-light relative overflow-hidden py-28 md:py-40" use:fx aria-labelledby="leg-title">
	<p class="ghost display pointer-events-none absolute top-10 left-0 text-[clamp(7rem,20vw,20rem)] leading-none italic whitespace-nowrap select-none" data-parallax-x="0.35" aria-hidden="true">Excelencia &amp; Legado</p>
	<div class="wrap relative grid items-center gap-16 lg:grid-cols-12">
		<div class="relative lg:col-span-5">
			<div class="relative aspect-[4/5] w-full max-w-md" data-parallax="-0.15"><div class="h-full w-full" data-mask="inset">
				<Portrait class="h-full w-full shadow-[0_40px_80px_-30px_rgba(0,0,0,.45)]" />
			</div></div>
			<!-- Emblema real (HQ Santos Quelca) -->
			<div class="emblem absolute -right-2 -bottom-10 w-40 overflow-hidden rounded-2xl border border-gold/30 bg-white p-2 shadow-xl sm:right-8 md:w-52" data-parallax="0.35">
				<img src={site.emblem} alt="Emblema HQ Santos Quelca" class="w-full rounded-xl" loading="lazy" decoding="async" width="1024" height="1024" />
			</div>
		</div>

		<div class="lg:col-span-7">
			<p class="eyebrow mb-8" id="leg-title">Excelencia &amp; Legado</p>
			<blockquote>
				<p class="display text-[clamp(2.1rem,4.6vw,4.4rem)] leading-[1.02]" data-words>
					“{site.quote.text}”
				</p>
				<footer class="mt-8 flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-ink/60 uppercase">
					<span class="h-px w-10 bg-gold-3"></span> Hugo Santos Quelca
				</footer>
			</blockquote>
			<p class="mt-12 max-w-2xl text-lg leading-relaxed text-ink/75" data-reveal>{site.manifesto}</p>
		</div>
	</div>
</section>

<style>
	.ghost {
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-gold-3) 30%, transparent);
	}
</style>
