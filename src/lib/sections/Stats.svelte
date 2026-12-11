<script lang="ts">
	import { site } from '#lib/site.ts';
	import { fx } from '#lib/fx.ts';
</script>

<section class="on-green grain relative overflow-hidden py-24 md:py-32" use:fx aria-label="En cifras">
	<div class="wrap">
		<div class="grid gap-px overflow-hidden rounded-[2rem] border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
			{#each site.stats as s}
				<div class="bg-emerald p-8 md:p-10">
					<p class="display gold-text text-[clamp(4rem,8vw,6.5rem)] leading-none">
						{#if s.value !== null}<span data-count={s.value}>{s.value}</span>{:else}—{/if}
					</p>
					<p class="mt-4 text-lg">{s.label}</p>
					<p class="mt-1 font-mono text-xs tracking-wider text-ivory/55 uppercase">{s.note}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
