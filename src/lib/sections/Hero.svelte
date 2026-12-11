<script lang="ts">
	import { onMount } from 'svelte';
	import { site, waLink } from '#lib/site.ts';
	import { gsap, ScrollTrigger, SplitText, prefersReduced, scrollToTarget } from '#lib/motion.ts';
	import { ui } from '#lib/state.svelte.ts';
	import Icon from '#lib/components/Icon.svelte';
	import { fx } from '#lib/fx.ts';

	let section: HTMLElement;
	let title: HTMLHeadingElement;
	let progress = $state(0);
	let Scene: typeof import('#lib/components/HeroScene.svelte').default | null = $state(null);

	onMount(() => {
		import('#lib/components/HeroScene.svelte').then((m) => (Scene = m.default));
		if (prefersReduced()) return;

		const st = ScrollTrigger.create({
			trigger: section,
			start: 'top top',
			end: 'bottom top',
			onUpdate: (s) => (progress = s.progress)
		});

		const split = SplitText.create(title, { type: 'chars,lines', linesClass: 'split-line', mask: 'lines' });
		gsap.set(section.querySelectorAll('.h-fade'), { autoAlpha: 0, y: 30 });
		gsap.set(split.chars, { yPercent: 120 });

		let tl: gsap.core.Timeline | undefined;
		const play = () => {
			tl = gsap.timeline({ delay: 0.1 });
			tl.to(split.chars, { yPercent: 0, stagger: 0.025, duration: 1.3 })
				.to(section.querySelectorAll('.h-fade'), { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.1 }, 0.5)
				.fromTo(
					section.querySelector('.h-slogan'),
					{ scrambleText: { text: ' ' } },
					{ duration: 1.6, ease: 'none', scrambleText: { text: site.slogan, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ§¶·', speed: 0.6 } },
					0.7
				);
		};
		let stop: (() => void) | undefined;
		if (ui.ready) play();
		else {
			stop = $effect.root(() => {
				$effect(() => {
					if (ui.ready && !tl) play();
				});
			});
		}

		// el título se aleja al hacer scroll
		const out = gsap.to(section.querySelector('.h-copy'), {
			yPercent: -18,
			autoAlpha: 0.2,
			ease: 'none',
			scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true }
		});

		return () => {
			stop?.();
			st.kill();
			tl?.kill();
			out.scrollTrigger?.kill();
			out.kill();
			split.revert();
		};
	});
</script>

<section bind:this={section} use:fx class="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pt-32 pb-16 md:items-center md:pb-24">
	<!-- Fondo -->
	<div class="pointer-events-none absolute inset-0 -z-10">
		<div class="absolute inset-0 bg-[radial-gradient(70%_60%_at_75%_40%,color-mix(in_oklab,var(--color-emerald-2)_45%,transparent),transparent_70%)]"></div>
		<div class="absolute inset-0 translate-y-[-12%] opacity-40 md:translate-y-0 md:opacity-100">
			{#if Scene}<Scene {progress} />{/if}
		</div>
		<!-- Capas de profundidad (scroll + mouse) -->
		<div class="absolute inset-0" data-depth="0.15">
			<p class="hero-ghost display absolute top-[8%] left-[-2%] text-[clamp(8rem,26vw,26rem)] leading-none italic select-none" data-parallax="0.9">Legado</p>
		</div>
		<div class="absolute inset-0 hidden md:block" data-depth="0.35">
			<span class="col-line left-[6%]" data-parallax="0.5"></span>
			<span class="col-line left-[47%] opacity-50" data-parallax="1.1"></span>
			<span class="col-line right-[7%]" data-parallax="0.7"></span>
		</div>
		<div class="absolute inset-0" data-depth="0.7">
			{#each [[12, 22, 0.8], [38, 70, 1.4], [62, 18, 0.6], [84, 62, 1.8], [24, 84, 1.1], [72, 40, 2.2], [52, 88, 0.9]] as [x, y, sp]}
				<span class="mote" style="left:{x}%;top:{y}%" data-parallax={sp}></span>
			{/each}
		</div>
		<div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"></div>
	</div>

	<div class="h-copy wrap relative">
		<p class="h-fade eyebrow mb-8">Abogado · Autor · Mentor</p>
		<h1 bind:this={title} class="display text-[clamp(3.4rem,10.5vw,10rem)] leading-[0.88]">
			Hugo Santos<br /><span class="italic text-gold">Quelca Quelca</span>
		</h1>
		<p class="h-slogan mt-8 min-h-[1.5em] font-mono text-xs tracking-[0.25em] text-gold uppercase md:text-sm" aria-label={site.slogan}>
			{site.slogan}
		</p>
		<p class="h-fade lead mt-6 max-w-xl text-ivory">{site.subtitle}</p>

		<div class="h-fade mt-10 flex flex-col gap-3 sm:flex-row">
			<a href={waLink()} target="_blank" rel="noopener" class="btn btn-gold" data-magnetic data-cursor="Hablar">
				<Icon name="whatsapp" size={18} /> Agendar una conversación
			</a>
			<a href="#trayectoria" class="btn btn-ghost" data-magnetic onclick={(e) => { e.preventDefault(); scrollToTarget('#trayectoria'); }}>
				Conocer su trayectoria <Icon name="arrow" size={18} />
			</a>
		</div>

		<ul class="h-fade mt-14 grid max-w-3xl gap-4 border-t border-ivory/10 pt-6 text-sm text-ivory/70 sm:grid-cols-3">
			<li><span class="block font-mono text-[0.65rem] tracking-[0.2em] text-gold uppercase">Doctor</span>Derecho Constitucional · UMSA</li>
			<li><span class="block font-mono text-[0.65rem] tracking-[0.2em] text-gold uppercase">Magíster</span>Derecho Civil y Corporativo · UASB</li>
			<li><span class="block font-mono text-[0.65rem] tracking-[0.2em] text-gold uppercase">Fundador y CEO</span>Casa Legal Inmobiliaria</li>
		</ul>
	</div>

	<div class="h-fade pointer-events-none absolute right-[var(--gutter)] bottom-8 hidden items-center gap-3 font-mono text-[0.65rem] tracking-[0.3em] text-ivory/50 uppercase md:flex" aria-hidden="true">
		<span class="scroll-line"></span> Desliza
	</div>
</section>

<style>
	.hero-ghost {
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-gold) 22%, transparent);
		white-space: nowrap;
	}
	.col-line {
		position: absolute;
		top: -20%;
		width: 1px;
		height: 140%;
		background: linear-gradient(transparent, color-mix(in oklab, var(--color-gold) 35%, transparent) 30%, color-mix(in oklab, var(--color-gold) 35%, transparent) 70%, transparent);
	}
	.mote {
		position: absolute;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-gold-2);
		box-shadow: 0 0 14px 3px color-mix(in oklab, var(--color-gold) 60%, transparent);
		opacity: 0.7;
	}
	.scroll-line {
		width: 1px;
		height: 3rem;
		background: linear-gradient(var(--color-gold), transparent);
		animation: drip 2s ease-in-out infinite;
		transform-origin: top;
	}
	@keyframes drip {
		0% { transform: scaleY(0); }
		50% { transform: scaleY(1); }
		100% { transform: scaleY(1); opacity: 0; }
	}
</style>
