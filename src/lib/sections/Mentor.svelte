<script lang="ts">
	/** Mentoría: ofertas + "¿Dónde estás hoy?" (elige tu momento y recibe una ruta) */
	import { site, waLink } from '#lib/site.ts';
	import { gsap, prefersReduced } from '#lib/motion.ts';
	import { fx } from '#lib/fx.ts';
	import Icon from '#lib/components/Icon.svelte';

	let chosen = $state<string | null>(null);
	let panel: HTMLDivElement | undefined = $state();
	const path = $derived(site.paths.find((p) => p.id === chosen));

	function choose(id: string) {
		chosen = id;
		queueMicrotask(() => {
			if (panel && !prefersReduced()) {
				gsap.fromTo(panel.querySelectorAll('.r-anim'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.8 });
			}
		});
	}
</script>

<section id="mentoria" class="on-green grain relative overflow-hidden py-28 md:py-40" use:fx aria-labelledby="m-title">
	<div class="pointer-events-none absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full border border-gold/15" aria-hidden="true" data-parallax="0.2"></div>
	<div class="wrap relative">
		<div class="grid gap-10 lg:grid-cols-12">
			<div class="lg:col-span-7">
				<p class="eyebrow mb-6">Mentoría y formación</p>
				<h2 id="m-title" class="display h-lg" data-split>Un mentor no te da respuestas. <span class="gold-text italic">Te enseña a encontrarlas.</span></h2>
			</div>
			<p class="lead self-end lg:col-span-5" data-reveal>{site.mentor.intro}</p>
		</div>

		<div class="mt-16 grid gap-4 md:grid-cols-3" data-reveal="stagger">
			{#each site.mentor.offers as o}
				<article class="rounded-[1.5rem] border border-ivory/12 bg-ink/25 p-8 backdrop-blur-sm">
					<span class="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold"><Icon name={o.icon} size={22} /></span>
					<h3 class="display mt-8 text-3xl">{o.title}</h3>
					<p class="mt-3 text-ivory/70">{o.text}</p>
				</article>
			{/each}
		</div>

		<!-- Orientador de mentoría -->
		<div class="mt-20 overflow-hidden rounded-[2rem] border border-gold/25 bg-ink/40 p-6 sm:p-10 lg:p-14" data-reveal>
			<div class="grid gap-10 lg:grid-cols-2">
				<div>
					<p class="font-mono text-xs tracking-[0.25em] text-gold uppercase">Interactivo</p>
					<h3 class="display mt-3 text-[clamp(2rem,3.4vw,3rem)] leading-tight">¿Dónde estás hoy?</h3>
					<p class="mt-3 text-ivory/65">Elige tu momento y recibe una primera orientación y el siguiente paso sugerido.</p>
					<div class="mt-8 grid gap-3" role="radiogroup" aria-label="Tu momento">
						{#each site.paths as p}
							<button
								type="button"
								role="radio"
								aria-checked={chosen === p.id}
								onclick={() => choose(p.id)}
								class="flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-500 {chosen === p.id ? 'border-gold bg-gold/10 text-ivory' : 'border-ivory/12 text-ivory/75 hover:border-ivory/30'}"
							>
								<span>{p.label}</span>
								<span class="grid h-6 w-6 shrink-0 place-items-center rounded-full border {chosen === p.id ? 'border-gold bg-gold text-ink' : 'border-ivory/30'}">
									{#if chosen === p.id}<Icon name="arrow" size={14} stroke={2} />{/if}
								</span>
							</button>
						{/each}
					</div>
				</div>

				<div bind:this={panel} class="relative flex min-h-80 flex-col justify-center rounded-[1.5rem] bg-ivory p-8 text-ink sm:p-10" aria-live="polite">
					{#if path}
						<p class="r-anim font-mono text-xs tracking-[0.25em] text-gold-3 uppercase">Primera orientación</p>
						<p class="r-anim display mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-snug">“{path.advice}”</p>
						<p class="r-anim mt-8 font-mono text-xs tracking-[0.2em] text-ink/50 uppercase">Siguiente paso sugerido</p>
						<ul class="r-anim mt-3 grid gap-2">
							{#each path.next as n}<li class="flex items-center gap-3"><span class="h-1.5 w-1.5 rounded-full bg-gold-3"></span>{n}</li>{/each}
						</ul>
						<a href={waLink(path.msg)} target="_blank" rel="noopener" class="r-anim btn btn-dark mt-8 self-start" data-magnetic>
							<Icon name="whatsapp" size={18} /> Conversar con Hugo
						</a>
					{:else}
						<span class="display gold-text text-8xl italic">HQ</span>
						<p class="mt-4 max-w-xs text-ink/60">Selecciona una opción para ver tu orientación.</p>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
