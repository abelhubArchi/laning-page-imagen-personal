<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, prefersReduced } from '#lib/motion.ts';
	import { ui } from '#lib/state.svelte.ts';
	import Logo from './Logo.svelte';

	let el = $state<HTMLDivElement>();
	let counter = $state<HTMLSpanElement>();
	let gone = $state(false);

	onMount(() => {
		const finish = () => {
			ui.ready = true;
			gone = true;
		};
		let seen = false;
		try {
			seen = sessionStorage.getItem('hsq-loaded') === '1';
			sessionStorage.setItem('hsq-loaded', '1');
		} catch {}

		if (prefersReduced() || seen) {
			gsap.to(el!, { autoAlpha: 0, duration: prefersReduced() ? 0.01 : 0.5, onComplete: finish });
			return;
		}

		const obj = { v: 0 };
		const tl = gsap.timeline({ onComplete: finish });
		tl.from(el!.querySelectorAll('.logo-mark path'), { drawSVG: '0%', duration: 1.5, stagger: 0.08, ease: 'power2.inOut' }, 0)
			.from(el!.querySelector('.logo-txt'), { autoAlpha: 0, y: 4, duration: 0.8 }, 1)
			.from(el!.querySelectorAll('.ld-word'), { yPercent: 110, stagger: 0.08, duration: 1 }, 0.5)
			.to(obj, { v: 100, duration: 1.9, ease: 'power2.inOut', onUpdate: () => (counter!.textContent = String(Math.round(obj.v)).padStart(3, '0')) }, 0)
			.to(el!.querySelector('.ld-inner'), { y: -40, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, 2.05)
			.to(el!, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 2.3)
			.add(() => (ui.ready = true), 2.6);
		return () => tl.kill();
	});
</script>

<noscript><style>.cl-loader{display:none!important}</style></noscript>

{#if !gone}
	<div
		bind:this={el}
		class="cl-loader fixed inset-0 z-[100] grid place-items-center bg-ink"
		style="clip-path: inset(0% 0% 0% 0%)"
		role="status"
		aria-label="Cargando"
	>
		<div class="ld-inner flex flex-col items-center gap-8 px-6 text-center">
			<Logo size={104} wordmark={false} id="loader" />
			<p class="display overflow-hidden text-4xl md:text-6xl">
				<span class="ld-word inline-block">Hugo</span>
				<span class="ld-word inline-block">Santos</span>
				<span class="ld-word inline-block italic gold-text">Quelca</span>
			</p>
			<p class="font-mono text-xs tracking-[0.4em] text-mute uppercase">
				Excelencia &amp; Legado · <span bind:this={counter}>000</span>
			</p>
		</div>
	</div>
{/if}
