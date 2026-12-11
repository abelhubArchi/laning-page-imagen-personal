<script lang="ts">
	/** Libro en 3D (CSS) que gira con el scroll y se inclina con el mouse */
	import { onMount } from 'svelte';
	import { site, waLink } from '#lib/site.ts';
	import { gsap, MQ, prefersReduced } from '#lib/motion.ts';
	import { fx } from '#lib/fx.ts';
	import Icon from '#lib/components/Icon.svelte';

	let section: HTMLElement;
	let book: HTMLDivElement;

	onMount(() => {
		if (prefersReduced()) return;
		const mm = gsap.matchMedia();
		mm.add(MQ.motion, () => {
			gsap.fromTo(
				book,
				{ rotateY: -55, rotateX: 12 },
				{ rotateY: -18, rotateX: 4, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'center center', scrub: 1 } }
			);
		});
		return () => mm.revert();
	});
</script>

<section bind:this={section} id="obra" class="on-light relative overflow-hidden py-28 md:py-40" use:fx aria-labelledby="b-title">
	<p class="ghost display pointer-events-none absolute bottom-6 left-0 text-[clamp(7rem,22vw,22rem)] leading-none whitespace-nowrap select-none" data-parallax-x="-0.4" aria-hidden="true">Tratado · Obra · Tratado</p>
	<div class="wrap relative grid items-center gap-20 lg:grid-cols-2">
		<div class="book-stage grid place-items-center py-10">
			<div bind:this={book} class="book" style="transform: rotateY(-22deg) rotateX(6deg)">
				<div class="book-cover">
					<div class="flex items-center justify-between font-mono text-[0.55rem] tracking-[0.3em] text-gold-2/80 uppercase">
						<span>Tratado</span><span>HQ</span>
					</div>
					<div>
						<span class="block h-px w-12 bg-gold"></span>
						<p class="display mt-5 text-[clamp(1.5rem,6.5vw,2rem)] leading-[0.95] text-ivory">Tratado de<br /><span class="gold-text italic">Derecho Urbano</span><br />y Saneamiento</p>
					</div>
					<p class="font-mono text-[0.55rem] tracking-[0.3em] text-ivory/70 uppercase">Hugo Santos Quelca Quelca</p>
				</div>
				<div class="book-spine"></div>
				<div class="book-pages"></div>
			</div>
			<span class="shadow" aria-hidden="true"></span>
		</div>

		<div>
			<p class="eyebrow mb-6">Publicaciones y libros</p>
			<h2 id="b-title" class="display h-lg" data-split>Una obra para quien <span class="italic text-gold-3">construye</span>.</h2>
			<p class="mt-8 text-lg leading-relaxed text-ink/75" data-reveal>{site.book.text}</p>
			<ul class="mt-8 grid gap-3 text-ink/80" data-reveal="stagger">
				<li class="flex gap-3"><Icon name="book" size={20} class="mt-0.5 shrink-0 text-gold-3" /> Saneamiento del derecho propietario paso a paso</li>
				<li class="flex gap-3"><Icon name="house" size={20} class="mt-0.5 shrink-0 text-gold-3" /> Marco legal del desarrollo inmobiliario en Bolivia</li>
				<li class="flex gap-3"><Icon name="scale" size={20} class="mt-0.5 shrink-0 text-gold-3" /> Para abogados, arquitectos, desarrolladores y propietarios</li>
			</ul>
			<p class="mt-6 font-mono text-xs tracking-wider text-ink/45 uppercase">{site.book.details}</p>
			<div class="mt-10 flex flex-col gap-3 sm:flex-row">
				<a href={waLink(`Hola Dr. Hugo, me interesa el ${site.book.title}. ¿Cómo puedo conseguirlo?`)} target="_blank" rel="noopener" class="btn btn-dark" data-magnetic>
					Quiero el libro <Icon name="arrow" size={18} />
				</a>
				<a href={waLink('Hola Dr. Hugo, quisiera invitarlo a presentar su libro en nuestra institución.')} target="_blank" rel="noopener" class="btn btn-ghost">Invitar a una presentación</a>
			</div>
		</div>
	</div>
</section>

<style>
	.ghost {
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-emerald) 18%, transparent);
	}
	.book-stage {
		perspective: 1600px;
		position: relative;
	}
	.book {
		--w: min(19rem, 62vw);
		--h: calc(var(--w) * 1.42);
		--d: 2.6rem;
		position: relative;
		width: var(--w);
		height: var(--h);
		transform-style: preserve-3d;
	}
	.book > div {
		position: absolute;
		inset: 0;
	}
	.book-cover {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 1.8rem 1.6rem;
		border-radius: 4px 10px 10px 4px;
		background:
			radial-gradient(120% 70% at 20% 10%, color-mix(in oklab, var(--color-gold) 22%, transparent), transparent 60%),
			linear-gradient(150deg, var(--color-emerald-2), var(--color-emerald) 55%, #07251b);
		box-shadow: inset 4px 0 10px rgba(0, 0, 0, 0.35), inset 0 0 0 1px color-mix(in oklab, var(--color-gold) 35%, transparent);
		transform: translateZ(calc(var(--d) / 2));
		backface-visibility: hidden;
	}
	.book-spine {
		width: var(--d) !important;
		background: linear-gradient(90deg, #06201a, var(--color-emerald), #06201a);
		transform: rotateY(-90deg) translateZ(calc(var(--d) / 2)) ;
		transform-origin: center;
		left: calc(var(--d) / -2) !important;
	}
	.book-pages {
		width: calc(var(--d) - 6px) !important;
		left: auto !important;
		right: calc(var(--d) / -2 + 3px) !important;
		top: 4px !important;
		bottom: 4px !important;
		background: repeating-linear-gradient(90deg, #f4efe2 0 2px, #e3dcc9 2px 3px);
		transform: rotateY(90deg);
	}
	.shadow {
		position: absolute;
		bottom: 0;
		width: 60%;
		height: 2rem;
		border-radius: 50%;
		background: radial-gradient(rgba(0, 0, 0, 0.35), transparent 70%);
		filter: blur(6px);
	}
</style>
