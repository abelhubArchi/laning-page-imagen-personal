<script lang="ts">
	/**
	 * Especialidades: lista a la izquierda que cambia un "expediente"
	 * fijo a la derecha (escritorio: por scroll; móvil: por pestañas).
	 */
	import { onMount } from 'svelte';
	import { site, waLink } from '#lib/site.ts';
	import { gsap, ScrollTrigger, MQ, prefersReduced } from '#lib/motion.ts';
	import { fx } from '#lib/fx.ts';
	import Icon from '#lib/components/Icon.svelte';

	let active = $state(0);
	let section: HTMLElement;
	let doc: HTMLDivElement;
	const p = $derived(site.pillars[active]);

	function pick(i: number) {
		if (i === active) return;
		active = i;
		if (!prefersReduced() && doc) {
			gsap.fromTo(doc.querySelectorAll('.d-anim'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.7 });
		}
	}

	onMount(() => {
		const mm = gsap.matchMedia();
		mm.add(MQ.desktop, () => {
			const triggers = Array.from(section.querySelectorAll<HTMLElement>('.p-item')).map((el, i) =>
				ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && pick(i) })
			);
			return () => triggers.forEach((t) => t.kill());
		});
		return () => mm.revert();
	});
</script>

<section bind:this={section} id="especialidades" class="relative bg-ink py-28 md:py-40" use:fx aria-labelledby="p-title">
	<div class="wrap">
		<p class="eyebrow mb-6">Especialidades</p>
		<h2 id="p-title" class="display h-lg max-w-4xl" data-split>Cuatro disciplinas, <span class="gold-text italic">un mismo criterio</span>.</h2>

		<!-- Pestañas móviles -->
		<div class="mt-10 flex flex-wrap gap-2 lg:hidden" role="tablist" aria-label="Especialidades">
			{#each site.pillars as item, i}
				<button
					type="button"
					role="tab"
					aria-selected={active === i}
					class="rounded-full border px-4 py-2 text-sm transition-colors {active === i ? 'border-gold bg-gold text-ink' : 'border-ivory/20 text-ivory/75'}"
					onclick={() => pick(i)}>{item.title}</button
				>
			{/each}
		</div>

		<div class="mt-10 grid gap-12 lg:mt-20 lg:grid-cols-12">
			<ol class="hidden lg:col-span-6 lg:block">
				{#each site.pillars as item, i}
					<li class="p-item flex min-h-[62vh] flex-col justify-center border-t border-ivory/10 py-10 transition-opacity duration-500" class:opacity-35={active !== i}>
						<p class="font-mono text-sm text-gold">{item.n}</p>
						<h3 class="display mt-4 text-[clamp(2.4rem,3.6vw,3.6rem)] leading-none">{item.title}</h3>
						<p class="display mt-4 text-2xl text-ivory/80 italic">{item.short}</p>
						<p class="mt-6 max-w-lg text-ivory/65">{item.text}</p>
					</li>
				{/each}
			</ol>

			<div class="lg:col-span-6">
				<div class="lg:sticky lg:top-[14vh]">
					<div bind:this={doc} class="dossier relative overflow-hidden rounded-[2rem] p-6 sm:p-10" data-tilt>
						<div class="d-anim flex items-center justify-between font-mono text-[0.65rem] tracking-[0.25em] text-gold uppercase">
							<span>Expediente · {p.n}</span>
							<span>{p.doc}</span>
						</div>
						<div class="hairline my-6"></div>
						<h3 class="d-anim display text-[clamp(2rem,3vw,2.8rem)] leading-tight">{p.title}</h3>
						<p class="d-anim mt-3 text-ivory/70 lg:hidden">{p.text}</p>
						<ul class="mt-8 grid gap-3">
							{#each p.lines as line, j (p.key + j)}
								<li class="d-anim flex items-center gap-4 rounded-xl border border-ivory/10 bg-ivory/[0.03] px-4 py-4">
									<span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 font-mono text-xs text-gold">{j + 1}</span>
									<span class="text-ivory/85">{line}</span>
									<Icon name="arrow-up-right" size={16} class="ml-auto shrink-0 text-gold/70" />
								</li>
							{/each}
						</ul>
						<div class="d-anim mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
							<div class="flex items-center gap-3">
								<span class="seal grid h-14 w-14 place-items-center rounded-full display text-xl italic text-gold">HQ</span>
								<span class="text-sm text-ivory/55">Revisado con criterio<br />y precisión legal</span>
							</div>
							<a href={waLink(`Hola Dr. Hugo, quisiera consultarle sobre ${p.title}.`)} target="_blank" rel="noopener" class="btn btn-gold !py-3" data-magnetic>Consultar</a>
						</div>
						<span class="pointer-events-none absolute -right-6 -bottom-16 display text-[12rem] leading-none text-ivory/[0.035] select-none" aria-hidden="true">{p.n}</span>
					</div>
					<p class="mt-4 text-center font-mono text-[0.6rem] tracking-[0.2em] text-ivory/35 uppercase">Ilustración del enfoque de trabajo · no es un caso real</p>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.dossier {
		background:
			radial-gradient(100% 60% at 100% 0%, color-mix(in oklab, var(--color-emerald-3) 22%, transparent), transparent 60%),
			linear-gradient(160deg, var(--color-ink-3), var(--color-ink-2));
		border: 1px solid color-mix(in oklab, var(--color-gold) 25%, transparent);
		box-shadow: 0 50px 100px -40px rgba(0, 0, 0, 0.8);
	}
	.seal {
		border: 1px dashed color-mix(in oklab, var(--color-gold) 60%, transparent);
	}
</style>
