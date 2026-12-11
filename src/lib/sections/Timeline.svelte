<script lang="ts">
	/**
	 * Trayectoria: en escritorio, carril horizontal fijado (pin + scrub)
	 * con una línea dorada que se dibuja. En móvil y con menos movimiento,
	 * una lista vertical sin pin.
	 */
	import { onMount, flushSync } from 'svelte';
	import { site } from '#lib/site.ts';
	import { gsap, MQ, prefersReduced } from '#lib/motion.ts';
	import { fx } from '#lib/fx.ts';

	let section: HTMLElement;
	let track: HTMLDivElement;
	let pinned = $state(false);

	onMount(() => {
		if (prefersReduced()) return;
		const mm = gsap.matchMedia();
		mm.add(MQ.desktop, () => {
			flushSync(() => (pinned = true));
			const dist = () => track.scrollWidth - window.innerWidth;
			const tween = gsap.to(track, {
				x: () => -dist(),
				ease: 'none',
				scrollTrigger: {
					trigger: section,
					start: 'top top',
					end: () => '+=' + dist(),
					pin: true,
					scrub: 0.8,
					invalidateOnRefresh: true
				}
			});
			gsap.fromTo(section.querySelector('.tl-line'), { scaleX: 0 }, {
				scaleX: 1,
				ease: 'none',
				scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist(), scrub: true }
			});
			section.querySelectorAll<HTMLElement>('.tl-card').forEach((card) => {
				gsap.from(card.querySelector('.tl-year'), {
					yPercent: 60,
					autoAlpha: 0,
					scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 85%', toggleActions: 'play none none reverse' }
				});
			});
			return () => flushSync(() => (pinned = false));
		});
		return () => mm.revert();
	});
</script>

<section bind:this={section} id="trayectoria" class="relative overflow-hidden bg-ink py-28 lg:py-0" class:is-pinned={pinned} use:fx aria-labelledby="tl-title">
	<div class="tl-inner">
		<div class="wrap tl-head">
			<p class="eyebrow mb-6">Trayectoria académica y profesional</p>
			<h2 id="tl-title" class="display h-lg max-w-3xl" data-split>Un camino construido <span class="gold-text italic">con rigor</span>.</h2>
		</div>

		<div class="tl-viewport">
			<div bind:this={track} class="tl-track">
				<div class="tl-line" aria-hidden="true"></div>
				{#each site.timeline as item, i}
					<article class="tl-card card" data-tilt>
						<p class="tl-year display gold-text">{item.year}</p>
						<span class="tl-dot" aria-hidden="true"></span>
						<p class="mt-6 font-mono text-[0.65rem] tracking-[0.25em] text-gold uppercase">0{i + 1} · {item.place}</p>
						<h3 class="display mt-3 text-3xl leading-tight">{item.title}</h3>
						<p class="mt-4 text-ivory/65">{item.text}</p>
					</article>
				{/each}
				<div class="tl-end" aria-hidden="true">
					<p class="display text-[clamp(2rem,3.4vw,3.2rem)] leading-tight text-ivory/85">Y lo más importante:<br /><span class="gold-text italic">las personas que forma.</span></p>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.tl-track {
		position: relative;
		display: grid;
		gap: 1.25rem;
		padding-inline: var(--gutter);
		margin-top: 3.5rem;
	}
	.tl-card {
		position: relative;
		padding: 2rem;
	}
	.tl-year {
		font-size: clamp(3.5rem, 8vw, 6rem);
		line-height: 1;
	}
	.tl-dot {
		display: none;
	}
	.tl-line,
	.tl-end {
		display: none;
	}
	@media (min-width: 768px) {
		.tl-track {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (min-width: 1024px) {
		.tl-track {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	/* Escritorio con movimiento: carril horizontal */
	.is-pinned {
		height: 100svh;
	}
	.is-pinned .tl-inner {
		height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.is-pinned .tl-track {
		display: flex;
		width: max-content;
		gap: 2rem;
		padding-right: 20vw;
		align-items: stretch;
	}
	.is-pinned .tl-card {
		width: min(30rem, 34vw);
		flex-shrink: 0;
		margin-top: 4rem;
	}
	.is-pinned .tl-dot {
		display: block;
		position: absolute;
		top: -2.55rem;
		left: 2rem;
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: var(--color-gold);
		box-shadow: 0 0 0 6px color-mix(in oklab, var(--color-gold) 18%, transparent);
	}
	.is-pinned .tl-line {
		display: block;
		position: absolute;
		top: 1.6rem;
		left: var(--gutter);
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, var(--color-gold), var(--color-gold-3) 70%, transparent);
		transform-origin: left;
	}
	.is-pinned .tl-end {
		display: flex;
		align-items: center;
		width: 28rem;
		flex-shrink: 0;
		margin-top: 4rem;
		padding-left: 2rem;
	}
</style>
