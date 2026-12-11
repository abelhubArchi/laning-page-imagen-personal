<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, MQ, prefersReduced } from '#lib/motion.ts';

	let dot: HTMLDivElement;
	let ring: HTMLDivElement;
	let enabled = $state(false);
	let label = $state('');
	let active = $state(false);

	onMount(() => {
		if (!window.matchMedia(MQ.fine).matches || prefersReduced()) return;
		enabled = true;
		document.documentElement.classList.add('has-cursor');

		const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
		const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
		const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
		const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });

		const move = (e: PointerEvent) => {
			dx(e.clientX);
			dy(e.clientY);
			rx(e.clientX);
			ry(e.clientY);
		};
		const over = (e: Event) => {
			const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor], input, textarea, select, label');
			active = !!t;
			label = t?.dataset.cursor ?? '';
		};
		const leaveWin = () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 });
		const enterWin = () => gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });

		window.addEventListener('pointermove', move, { passive: true });
		document.addEventListener('pointerover', over);
		document.documentElement.addEventListener('pointerleave', leaveWin);
		document.documentElement.addEventListener('pointerenter', enterWin);
		return () => {
			window.removeEventListener('pointermove', move);
			document.removeEventListener('pointerover', over);
			document.documentElement.removeEventListener('pointerleave', leaveWin);
			document.documentElement.removeEventListener('pointerenter', enterWin);
			document.documentElement.classList.remove('has-cursor');
		};
	});
</script>

<div class="pointer-events-none fixed top-0 left-0 z-[90] {enabled ? '' : 'hidden'}" aria-hidden="true">
	<div bind:this={dot} class="absolute -mt-[3px] -ml-[3px] h-[6px] w-[6px] rounded-full bg-gold mix-blend-difference"></div>
	<div
		bind:this={ring}
		class="ring absolute grid place-items-center rounded-full border border-gold/60 font-mono text-[10px] tracking-[0.2em] text-ink uppercase transition-[width,height,margin,background-color] duration-500 ease-[var(--ease-out-expo)]"
		class:is-active={active}
		class:has-label={!!label}
	>
		{#if label}<span>{label}</span>{/if}
	</div>
</div>

<style>
	.ring {
		width: 36px;
		height: 36px;
		margin: -18px 0 0 -18px;
	}
	.ring.is-active {
		width: 64px;
		height: 64px;
		margin: -32px 0 0 -32px;
		background: color-mix(in oklab, var(--color-gold) 18%, transparent);
	}
	.ring.has-label {
		width: 92px;
		height: 92px;
		margin: -46px 0 0 -46px;
		background: var(--color-gold);
	}
	:global(html.has-cursor),
	:global(html.has-cursor *) {
		cursor: none !important;
	}
</style>
