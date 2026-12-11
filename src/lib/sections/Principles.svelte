<script lang="ts">
	/**
	 * Principios como tarjetas apiladas: en escritorio cada una se queda
	 * fija y la anterior se aleja (escala + oscurece) cuando llega la siguiente.
	 */
	import { onMount } from 'svelte';
	import { site } from '#lib/site.ts';
	import { gsap, MQ, prefersReduced } from '#lib/motion.ts';
	import { fx } from '#lib/fx.ts';

	let list: HTMLOListElement;
	const tones = ['tone-ink', 'tone-green', 'tone-ivory', 'tone-gold'];

	onMount(() => {
		if (prefersReduced()) return;
		const mm = gsap.matchMedia();
		mm.add(MQ.desktop, () => {
			const cards = Array.from(list.querySelectorAll<HTMLElement>('.st-card'));
			cards.slice(0, -1).forEach((card, i) => {
				const st = { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true };
				gsap.to(card.querySelector('.st-inner'), { scale: 0.9 + i * 0.015, ease: 'none', scrollTrigger: st });
				// oscurecer con una capa (más barato que filter)
				gsap.to(card.querySelector('.st-shade'), { opacity: 0.5, ease: 'none', scrollTrigger: { ...st } });
			});
			cards.forEach((card) => {
				gsap.fromTo(
					card.querySelector('.st-word'),
					{ yPercent: 40 },
					{ yPercent: -20, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true } }
				);
			});
		});
		return () => mm.revert();
	});
</script>

<section class="relative bg-ink py-28 md:py-40" use:fx aria-labelledby="pr-title">
	<div class="wrap">
		<div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
			<div>
				<p class="eyebrow mb-6">Principios</p>
				<h2 id="pr-title" class="display h-lg max-w-3xl" data-split>Lo que <span class="gold-text italic">enseña</span>, empieza por lo que practica.</h2>
			</div>
			<p class="max-w-sm text-ivory/60" data-reveal>Cuatro ideas que atraviesan su ejercicio profesional, su obra y su manera de formar a otros.</p>
		</div>

		<ol bind:this={list} class="mt-16 grid gap-6 lg:gap-[12vh]">
			{#each site.principles as pr, i}
				<li class="st-card lg:sticky" style="top: calc(12vh + {i * 1.6}rem)">
					<article class="st-inner {tones[i]} relative grid min-h-[22rem] origin-top overflow-hidden rounded-[2rem] p-8 md:p-14 lg:min-h-[66vh] lg:grid-cols-12 lg:items-end">
						<span class="absolute top-8 right-8 font-mono text-xs tracking-[0.3em] uppercase opacity-60 md:top-12 md:right-14">Principio 0{i + 1}</span>
						<div class="lg:col-span-8">
							<h3 class="st-word display text-[clamp(4rem,12vw,12rem)] leading-[0.85] italic">{pr.k}</h3>
						</div>
						<p class="mt-6 max-w-sm text-xl leading-snug opacity-80 lg:col-span-4 lg:justify-self-end">{pr.v}</p>
						<span class="ring" aria-hidden="true"></span>
						<span class="st-shade pointer-events-none absolute inset-0 bg-black opacity-0" aria-hidden="true"></span>
					</article>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.st-inner {
		box-shadow: 0 -30px 80px -40px rgba(0, 0, 0, 0.8);
		will-change: transform;
	}
	.tone-ink {
		background: linear-gradient(160deg, var(--color-ink-3), var(--color-ink-2));
		border: 1px solid color-mix(in oklab, var(--color-gold) 25%, transparent);
		color: var(--color-ivory);
	}
	.tone-ink .st-word {
		color: var(--color-gold-2);
	}
	.tone-green {
		background: radial-gradient(120% 90% at 90% 0%, var(--color-emerald-2), var(--color-emerald) 60%);
		color: var(--color-ivory);
	}
	.tone-ivory {
		background: var(--color-ivory);
		color: var(--color-ink);
	}
	.tone-ivory .st-word {
		color: var(--color-emerald);
	}
	.tone-gold {
		background: linear-gradient(130deg, var(--color-gold-2), var(--color-gold) 50%, var(--color-gold-3));
		color: var(--color-ink);
	}
	.ring {
		position: absolute;
		right: -8rem;
		bottom: -12rem;
		width: 30rem;
		height: 30rem;
		border-radius: 50%;
		border: 1px solid currentColor;
		opacity: 0.12;
		pointer-events: none;
	}
</style>
