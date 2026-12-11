/**
 * Acción `use:fx` — activa los efectos declarados con atributos data-*
 * dentro de un nodo. Se limpia sola al desmontar (gsap.context + matchMedia).
 *
 *  data-reveal            → aparece desde abajo (data-reveal="stagger" anima a sus hijos)
 *  data-split             → título que sube línea por línea con máscara
 *  data-scramble          → texto que se "descifra"
 *  data-parallax="0.3"    → parallax (velocidad relativa)
 *  data-mask="circle|diagonal|inset" → revelado con clip-path ligado al scroll
 *  data-count="120"       → contador (data-prefix / data-suffix opcionales)
 *  data-draw              → dibuja los trazos SVG internos
 *  data-words             → palabras que se iluminan con el scroll
 *  data-magnetic          → botón magnético (solo puntero fino)
 *  data-tilt              → tarjeta con inclinación 3D (solo puntero fino)
 *  data-parallax-x="-0.3" → desplazamiento horizontal ligado al scroll
 *  data-rotate="12"       → giro suave ligado al scroll (grados)
 *  data-scale-in          → la sección crece desde 0.9 con esquinas redondeadas
 *  data-zoom="1.25"       → imagen/capa que se acerca al hacer scroll (efecto Ken Burns)
 *  data-depth="0.4"       → capa que sigue al mouse (profundidad, solo puntero fino)
 */
import { gsap, ScrollTrigger, SplitText, MQ, prefersReduced } from './motion';

export function fx(node: HTMLElement) {
	if (prefersReduced()) return {};

	const q = <T extends Element = HTMLElement>(sel: string) => Array.from(node.querySelectorAll<T & Element>(sel)) as T[];
	const cleanups: (() => void)[] = [];
	const splits: SplitText[] = [];

	const mm = gsap.matchMedia(node);
	mm.add({ motion: MQ.motion, desktop: MQ.desktop, fine: MQ.fine }, (ctx) => {
		const { motion, desktop, fine } = ctx.conditions as Record<string, boolean>;
		if (!motion) return;

		// Revelado simple
		q('[data-reveal]').forEach((el) => {
			const targets = el.dataset.reveal === 'stagger' ? Array.from(el.children) : [el];
			gsap.from(targets, {
				y: 48,
				autoAlpha: 0,
				duration: 1.2,
				stagger: 0.08,
				scrollTrigger: { trigger: el, start: 'top 88%', once: true }
			});
		});

		// Títulos por líneas
		q('[data-split]').forEach((el) => {
			const s = SplitText.create(el, { type: 'lines,words', linesClass: 'split-line', mask: 'lines' });
			splits.push(s);
			gsap.from(s.lines, {
				yPercent: 110,
				duration: 1.3,
				stagger: 0.09,
				scrollTrigger: { trigger: el, start: 'top 90%', once: true }
			});
		});

		// Texto que se descifra
		q('[data-scramble]').forEach((el) => {
			const text = el.textContent ?? '';
			gsap.fromTo(
				el,
				{ scrambleText: { text: ' ', chars: '' } },
				{
					duration: Math.min(2.2, 0.6 + text.length * 0.025),
					ease: 'none',
					scrambleText: { text, chars: 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ§¶†0123456789', revealDelay: 0.15, speed: 0.5 },
					scrollTrigger: { trigger: el, start: 'top 92%', once: true }
				}
			);
		});

		// Parallax
		q('[data-parallax]').forEach((el) => {
			const speed = parseFloat(el.dataset.parallax || '0.2') * (desktop ? 1 : 0.4);
			gsap.fromTo(
				el,
				{ yPercent: -speed * 50 },
				{
					yPercent: speed * 50,
					ease: 'none',
					scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true }
				}
			);
		});

		// Parallax horizontal
		q('[data-parallax-x]').forEach((el) => {
			const speed = parseFloat(el.dataset.parallaxX || '0.2') * (desktop ? 1 : 0.5);
			gsap.fromTo(
				el,
				{ xPercent: -speed * 50 },
				{
					xPercent: speed * 50,
					ease: 'none',
					scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true }
				}
			);
		});

		// Giro ligado al scroll
		q('[data-rotate]').forEach((el) => {
			const deg = parseFloat(el.dataset.rotate || '10');
			gsap.fromTo(
				el,
				{ rotate: -deg },
				{ rotate: deg, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
			);
		});

		// Sección que crece
		q('[data-scale-in]').forEach((el) => {
			gsap.fromTo(
				el,
				{ scale: desktop ? 0.9 : 0.96, borderRadius: desktop ? '3rem' : '1.5rem' },
				{ scale: 1, borderRadius: '0rem', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true } }
			);
		});

		// Acercamiento
		q('[data-zoom]').forEach((el) => {
			const z = parseFloat(el.dataset.zoom || '1.2');
			gsap.fromTo(
				el,
				{ scale: z },
				{ scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } }
			);
		});

		// Máscaras
		q('[data-mask]').forEach((el) => {
			const kind = el.dataset.mask;
			const from =
				kind === 'circle'
					? 'circle(8% at 50% 50%)'
					: kind === 'diagonal'
						? 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)'
						: 'inset(18% 12% 18% 12% round 2rem)';
			const to =
				kind === 'circle'
					? 'circle(75% at 50% 50%)'
					: kind === 'diagonal'
						? 'polygon(0% 0%, 140% 0%, 100% 100%, 0% 100%)'
						: 'inset(0% 0% 0% 0% round 0rem)';
			gsap.fromTo(
				el,
				{ clipPath: from },
				{ clipPath: to, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 25%', scrub: 0.6 } }
			);
		});

		// Contadores
		q('[data-count]').forEach((el) => {
			const end = parseFloat(el.dataset.count || '0');
			const obj = { v: 0 };
			const pre = el.dataset.prefix ?? '';
			const suf = el.dataset.suffix ?? '';
			gsap.to(obj, {
				v: end,
				duration: 2,
				ease: 'power3.out',
				scrollTrigger: { trigger: el, start: 'top 90%', once: true },
				onUpdate: () => (el.textContent = `${pre}${Math.round(obj.v)}${suf}`)
			});
		});

		// Trazos SVG
		q('[data-draw]').forEach((el) => {
			gsap.from(el.querySelectorAll('path, line, circle, polyline, rect'), {
				drawSVG: '0%',
				duration: 2,
				ease: 'power2.inOut',
				stagger: 0.1,
				scrollTrigger: { trigger: el, start: 'top 85%', once: true }
			});
		});

		// Palabras que se iluminan
		q('[data-words]').forEach((el) => {
			const s = SplitText.create(el, { type: 'words' });
			splits.push(s);
			gsap.fromTo(
				s.words,
				{ opacity: 0.14 },
				{
					opacity: 1,
					stagger: 0.1,
					ease: 'none',
					scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true }
				}
			);
		});

		// Magnético + inclinación: solo con mouse
		if (fine) {
			q('[data-magnetic]').forEach((el) => {
				const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
				const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
				const move = (e: PointerEvent) => {
					const r = el.getBoundingClientRect();
					xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
					yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
				};
				const leave = () => {
					xTo(0);
					yTo(0);
				};
				el.addEventListener('pointermove', move);
				el.addEventListener('pointerleave', leave);
				cleanups.push(() => {
					el.removeEventListener('pointermove', move);
					el.removeEventListener('pointerleave', leave);
				});
			});

			// Capas que siguen al mouse
			const layers = q('[data-depth]');
			if (layers.length) {
				const tos = layers.map((el) => ({
					d: parseFloat(el.dataset.depth || '0.3'),
					x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }),
					y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' })
				}));
				const move = (e: PointerEvent) => {
					const px = e.clientX / window.innerWidth - 0.5;
					const py = e.clientY / window.innerHeight - 0.5;
					tos.forEach((t) => {
						t.x(px * t.d * 80);
						t.y(py * t.d * 60);
					});
				};
				window.addEventListener('pointermove', move, { passive: true });
				cleanups.push(() => window.removeEventListener('pointermove', move));
			}

			q('[data-tilt]').forEach((el) => {
				gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
				const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
				const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
				const move = (e: PointerEvent) => {
					const r = el.getBoundingClientRect();
					const px = (e.clientX - r.left) / r.width - 0.5;
					const py = (e.clientY - r.top) / r.height - 0.5;
					rx(-py * 10);
					ry(px * 12);
					el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
					el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
				};
				const leave = () => {
					rx(0);
					ry(0);
				};
				el.addEventListener('pointermove', move);
				el.addEventListener('pointerleave', leave);
				cleanups.push(() => {
					el.removeEventListener('pointermove', move);
					el.removeEventListener('pointerleave', leave);
				});
			});
		}
	});

	// Recalcular cuando cargan las fuentes
	document.fonts?.ready.then(() => ScrollTrigger.refresh());

	return {
		destroy() {
			cleanups.forEach((c) => c());
			mm.revert();
			splits.forEach((s) => s.revert());
		}
	};
}

/**
 * Acción `use:scaleIn` — la sección crece desde 0.9 con esquinas redondeadas
 * al entrar. Separada de `fx` para no volver a animar los efectos internos.
 */
export function scaleIn(node: HTMLElement) {
	if (prefersReduced()) return {};
	const mm = gsap.matchMedia(node);
	mm.add({ motion: MQ.motion, desktop: MQ.desktop }, (ctx) => {
		const { motion, desktop } = ctx.conditions as Record<string, boolean>;
		if (!motion) return;
		gsap.fromTo(
			node,
			{ scale: desktop ? 0.9 : 0.96, borderRadius: desktop ? '3rem' : '1.5rem' },
			{ scale: 1, borderRadius: '0rem', ease: 'none', scrollTrigger: { trigger: node, start: 'top bottom', end: 'top 25%', scrub: true } }
		);
	});
	return { destroy: () => mm.revert() };
}
