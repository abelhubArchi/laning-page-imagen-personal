<script lang="ts">
	/**
	 * Escena de parallax por capas: un horizonte paceño en línea dorada
	 * (Illimani, laderas, ciudad y dos columnas clásicas en primer plano).
	 * Escritorio: sección fijada con scrub. Móvil: parallax simple, sin pin.
	 * Menos movimiento: la escena queda estática.
	 */
	import { onMount } from 'svelte';
	import { gsap, MQ, prefersReduced } from '#lib/motion.ts';

	let section: HTMLElement;

	// Edificios deterministas (sin aleatoriedad para que el SSR coincida)
	const buildings = Array.from({ length: 46 }, (_, i) => {
		const w = 22 + ((i * 37) % 26);
		const h = 40 + ((i * 53) % 120) + (i > 14 && i < 30 ? 50 : 0);
		return { w, h };
	});
	let x = 0;
	const city = buildings.map((b) => {
		const r = { x, ...b };
		x += b.w + 4;
		return r;
	});
	const cityW = x;

	onMount(() => {
		if (prefersReduced()) return;
		const mm = gsap.matchMedia();
		mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
			const { desktop } = ctx.conditions as Record<string, boolean>;
			const q = (s: string) => section.querySelector(s);
			const tl = gsap.timeline({
				defaults: { ease: 'none' },
				scrollTrigger: desktop
					? { trigger: section, start: 'top top', end: '+=180%', pin: true, scrub: 1 }
					: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 }
			});
			const k = desktop ? 1 : 0.5;
			tl.fromTo(q('.hz-sun'), { yPercent: 60 * k }, { yPercent: -40 * k }, 0)
				.fromTo(q('.hz-far'), { yPercent: 18 * k }, { yPercent: -4 * k }, 0)
				.fromTo(q('.hz-mid'), { yPercent: 30 * k }, { yPercent: -8 * k }, 0)
				.fromTo(q('.hz-city'), { yPercent: 45 * k }, { yPercent: -10 * k }, 0)
				.fromTo(q('.hz-colL'), { xPercent: 0, yPercent: 25 * k }, { xPercent: -60 * k, yPercent: -15 * k }, 0)
				.fromTo(q('.hz-colR'), { xPercent: 0, yPercent: 25 * k }, { xPercent: 60 * k, yPercent: -15 * k }, 0)
				.fromTo(q('.hz-stars'), { yPercent: 0 }, { yPercent: -20 * k }, 0)
				.fromTo(q('.hz-title'), { scale: desktop ? 0.82 : 0.95, autoAlpha: 0.15, yPercent: 30 }, { scale: 1, autoAlpha: 1, yPercent: -10 }, 0)
				.fromTo(q('.hz-sub'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0 }, desktop ? 0.45 : 0.2);
			if (desktop) tl.to(q('.hz-title'), { yPercent: -40, autoAlpha: 0.0 }, 0.85).to(q('.hz-sub'), { autoAlpha: 0 }, 0.85);
		});
		return () => mm.revert();
	});
</script>

<section bind:this={section} class="horizon relative h-[100svh] min-h-[38rem] overflow-hidden" aria-labelledby="hz-title">
	<svg class="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
		<defs>
			<linearGradient id="hz-sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#050505" />
				<stop offset=".55" stop-color="#0e3a2b" />
				<stop offset="1" stop-color="#17573f" />
			</linearGradient>
			<radialGradient id="hz-glow" cx="50%" cy="50%" r="50%">
				<stop offset="0" stop-color="#e8d08f" stop-opacity=".55" />
				<stop offset="1" stop-color="#e8d08f" stop-opacity="0" />
			</radialGradient>
			<linearGradient id="hz-gold" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
				<stop offset="0" stop-color="#8f6f2a" />
				<stop offset=".5" stop-color="#e8d08f" />
				<stop offset="1" stop-color="#8f6f2a" />
			</linearGradient>
		</defs>

		<rect width="1600" height="900" fill="url(#hz-sky)" />

		<g class="hz-stars" fill="#e8d08f">
			{#each Array.from({ length: 70 }, (_, i) => i) as i}
				<circle cx={(i * 233) % 1600} cy={(i * 97) % 420} r={i % 7 === 0 ? 1.6 : 0.8} opacity={0.25 + (i % 5) * 0.12} />
			{/each}
		</g>

		<g class="hz-sun">
			<circle cx="800" cy="420" r="260" fill="url(#hz-glow)" />
			<circle cx="800" cy="420" r="92" fill="none" stroke="url(#hz-gold)" stroke-width="1.4" />
			<circle cx="800" cy="420" r="120" fill="none" stroke="#c9a24b" stroke-opacity=".25" stroke-width="1" />
		</g>

		<!-- Illimani -->
		<g class="hz-far">
			<path d="M0 640 L170 585 L320 610 L470 500 L560 540 L650 455 L720 400 L790 440 L860 380 L935 430 L1030 490 L1160 535 L1310 515 L1460 570 L1600 555 V900 H0Z" fill="#0b2a20" />
			<path d="M0 640 L170 585 L320 610 L470 500 L560 540 L650 455 L720 400 L790 440 L860 380 L935 430 L1030 490 L1160 535 L1310 515 L1460 570 L1600 555" fill="none" stroke="url(#hz-gold)" stroke-width="1.6" />
			<path d="M690 425 L720 400 L748 420 M830 405 L860 380 L895 405 M625 475 L650 455 L672 470" fill="none" stroke="#f5f1e8" stroke-opacity=".55" stroke-width="1.4" />
		</g>

		<!-- Laderas -->
		<g class="hz-mid">
			<path d="M0 720 C200 660 360 705 530 670 S860 650 1010 685 S1360 650 1600 695 V900 H0Z" fill="#081d16" />
			<path d="M0 720 C200 660 360 705 530 670 S860 650 1010 685 S1360 650 1600 695" fill="none" stroke="#c9a24b" stroke-opacity=".55" stroke-width="1.2" />
		</g>

		<!-- Ciudad -->
		<g class="hz-city" transform="translate({(1600 - cityW) / 2} 0)">
			{#each city as b, i}
				<rect x={b.x} y={800 - b.h} width={b.w} height={b.h + 120} fill="#050505" stroke="#c9a24b" stroke-opacity=".28" stroke-width=".8" />
				{#each Array.from({ length: Math.floor(b.h / 22) }, (_, j) => j) as j}
					{#if (i + j) % 3 !== 0}
						<rect x={b.x + 5} y={800 - b.h + 8 + j * 22} width="3" height="5" fill="#e8d08f" opacity={0.35 + ((i * j) % 4) * 0.15} />
						{#if b.w > 30}<rect x={b.x + b.w - 9} y={800 - b.h + 8 + j * 22} width="3" height="5" fill="#e8d08f" opacity=".4" />{/if}
					{/if}
				{/each}
			{/each}
			<rect x="-400" y="860" width={cityW + 800} height="60" fill="#050505" />
		</g>

		<!-- Columnas en primer plano -->
		{#each [['hz-colL', 90], ['hz-colR', 1390]] as [cls, cx]}
			<g class={cls as string}>
				<g transform="translate({cx} 0)">
					<rect x="-10" y="150" width="140" height="28" fill="#050505" stroke="url(#hz-gold)" stroke-width="1.2" />
					<rect x="0" y="178" width="120" height="16" fill="#050505" stroke="#c9a24b" stroke-opacity=".6" />
					<rect x="12" y="194" width="96" height="680" fill="#070707" stroke="#c9a24b" stroke-opacity=".5" />
					{#each [30, 50, 70, 90] as lx}<line x1={lx} y1="200" x2={lx} y2="868" stroke="#c9a24b" stroke-opacity=".28" />{/each}
					<rect x="-10" y="868" width="140" height="40" fill="#050505" stroke="url(#hz-gold)" stroke-width="1.2" />
				</g>
			</g>
		{/each}
	</svg>

	<div class="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,transparent,rgba(5,5,5,.55))]"></div>

	<div class="relative grid h-full place-items-center px-6 text-center">
		<div>
			<h2 id="hz-title" class="hz-title display text-[clamp(3rem,9vw,9rem)] leading-[0.9] [text-shadow:0_10px_60px_rgba(0,0,0,.6)]">
				Construir sobre<br /><span class="italic text-gold-2">suelo firme.</span>
			</h2>
			<p class="hz-sub mx-auto mt-8 max-w-xl text-lg text-ivory/80">
				Del pie del Illimani a la Ceja de El Alto: cada proyecto, cada hogar y cada empresa necesita una base jurídica que no se mueva.
			</p>
		</div>
	</div>
</section>
