<script lang="ts">
	import '../app.css';
	import { onMount, type Snippet } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { gsap, ScrollTrigger, startLenis, getLenis, prefersReduced } from '#lib/motion.ts';
	import { waLink } from '#lib/site.ts';
	import Loader from '#lib/components/Loader.svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Cursor from '#lib/components/Cursor.svelte';
	import Icon from '#lib/components/Icon.svelte';

	let { children }: { children: Snippet } = $props();
	let curtain: HTMLDivElement;
	let progress: HTMLDivElement;

	onMount(() => {
		startLenis();
		// barra de progreso de lectura
		const st = ScrollTrigger.create({
			start: 0,
			end: 'max',
			onUpdate: (self) => gsap.set(progress, { scaleX: self.progress })
		});
		return () => st.kill();
	});

	onNavigate((nav) => {
		if (prefersReduced() || !nav.to || nav.from?.url.pathname === nav.to.url.pathname) return;
		return new Promise<void>((resolve) => {
			gsap.fromTo(
				curtain,
				{ clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
				{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.6, ease: 'expo.inOut', onComplete: resolve }
			);
		});
	});

	afterNavigate((nav) => {
		if (nav.type === 'enter') return;
		const lenis = getLenis();
		if (!nav.to?.url.hash) {
			lenis?.scrollTo(0, { immediate: true, force: true });
			window.scrollTo(0, 0);
		}
		requestAnimationFrame(() => ScrollTrigger.refresh());
		if (!prefersReduced()) {
			gsap.to(curtain, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', duration: 0.8, ease: 'expo.inOut', delay: 0.05 });
		}
	});
</script>

<Loader />
<Cursor />
<Header />

<div bind:this={progress} class="fixed top-0 left-0 z-[60] h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-gold-3 via-gold-2 to-gold" aria-hidden="true"></div>

<main id="main">
	{@render children()}
</main>

<Footer />

<a
	href={waLink()}
	target="_blank"
	rel="noopener"
	class="wa-float fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-emerald-3 text-ivory shadow-xl md:right-8 md:bottom-8"
	aria-label="Escribir a Hugo Santos por WhatsApp"
	data-cursor="Chat"
>
	<Icon name="whatsapp" size={28} />
</a>

<div
	bind:this={curtain}
	class="pointer-events-none fixed inset-0 z-[95] grid place-items-center bg-emerald"
	style="clip-path: polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
	aria-hidden="true"
>
	<span class="display text-7xl italic gold-text">HQ</span>
</div>

<style>
	.wa-float::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 999px;
		border: 2px solid var(--color-emerald-3);
		animation: pulse 2.4s ease-out infinite;
	}
	@keyframes pulse {
		from {
			transform: scale(1);
			opacity: 0.8;
		}
		to {
			transform: scale(1.7);
			opacity: 0;
		}
	}
</style>
