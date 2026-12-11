import { browser } from '$app/env';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { Flip } from 'gsap/Flip';
import type Lenis from 'lenis';

if (browser) {
	gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Flip);
	gsap.defaults({ ease: 'expo.out', duration: 1.1 });
}

export { gsap, ScrollTrigger, SplitText, Flip };

export const MQ = {
	motion: '(prefers-reduced-motion: no-preference)',
	reduce: '(prefers-reduced-motion: reduce)',
	desktop: '(min-width: 1024px)',
	mobile: '(max-width: 1023.98px)',
	fine: '(pointer: fine)'
};

/** true si el sistema o el panel de accesibilidad piden menos movimiento */
export function prefersReduced(): boolean {
	if (!browser) return true;
	return (
		window.matchMedia(MQ.reduce).matches || document.documentElement.classList.contains('reduce-motion')
	);
}

let lenis: Lenis | null = null;

export async function startLenis() {
	if (!browser || lenis || prefersReduced()) return lenis;
	const { default: LenisCtor } = await import('lenis');
	lenis = new LenisCtor({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
	lenis.on('scroll', ScrollTrigger.update);
	// solo en desarrollo: facilita pruebas automáticas
	if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis;
	gsap.ticker.add((t) => lenis?.raf(t * 1000));
	gsap.ticker.lagSmoothing(0);
	return lenis;
}

export function getLenis() {
	return lenis;
}

export function scrollToTarget(target: string | HTMLElement | number) {
	if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
	else if (typeof target === 'number') window.scrollTo({ top: target });
	else {
		const el = typeof target === 'string' ? document.querySelector(target) : target;
		el?.scrollIntoView();
	}
}
