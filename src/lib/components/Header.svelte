<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { site, waLink } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { gsap, getLenis, prefersReduced, scrollToTarget } from '#lib/motion.ts';
	import { ui } from '#lib/state.svelte.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';
	import A11yPanel from './A11yPanel.svelte';

	let hidden = $state(false);
	let scrolled = $state(false);
	let menu: HTMLDivElement | undefined = $state();
	let a11yOpen = $state(false);
	let active = $state('');

	const home = href('/');
	const onHome = $derived(page.url.pathname === home);

	onMount(() => {
		let last = 0;
		const onScroll = () => {
			const y = window.scrollY;
			scrolled = y > 40;
			hidden = y > 300 && y > last && !ui.menuOpen;
			last = y;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		// resalta la sección visible
		const io = new IntersectionObserver(
			(entries) => entries.forEach((e) => e.isIntersecting && (active = '#' + e.target.id)),
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		site.nav.forEach((n) => {
			const s = document.querySelector(n.href);
			if (s) io.observe(s);
		});
		return () => {
			window.removeEventListener('scroll', onScroll);
			io.disconnect();
		};
	});

	function go(e: MouseEvent, hash: string) {
		if (!onHome) return;
		e.preventDefault();
		if (ui.menuOpen) toggleMenu(false);
		scrollToTarget(hash);
		history.replaceState(history.state, '', hash);
	}

	function toggleMenu(open = !ui.menuOpen) {
		ui.menuOpen = open;
		const lenis = getLenis();
		if (open) lenis?.stop();
		else lenis?.start();
		if (!menu) return;
		const reduce = prefersReduced();
		if (open) {
			gsap.set(menu, { display: 'flex' });
			gsap.fromTo(
				menu,
				{ clipPath: 'circle(0% at 92% 6%)' },
				{ clipPath: 'circle(150% at 92% 6%)', duration: reduce ? 0.01 : 1, ease: 'expo.inOut' }
			);
			gsap.from(menu.querySelectorAll('.m-item'), { yPercent: 120, stagger: 0.05, duration: reduce ? 0.01 : 1, delay: reduce ? 0 : 0.3 });
		} else {
			gsap.to(menu, {
				clipPath: 'circle(0% at 92% 6%)',
				duration: reduce ? 0.01 : 0.7,
				ease: 'expo.inOut',
				onComplete: () => {
					if (menu) gsap.set(menu, { display: 'none' });
				}
			});
		}
	}
</script>

<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
	Saltar al contenido
</a>

<header class="fixed inset-x-0 top-0 z-[58] transition-all duration-700 ease-[var(--ease-out-expo)]" class:-translate-y-full={hidden}>
	<div class="wrap flex items-center justify-between gap-4 py-4 transition-all duration-500" class:header-glass={scrolled}>
		<a href={home} aria-label="Inicio — {site.name}" class="relative z-[60] shrink-0">
			<Logo size={42} id="hdr" class="[&>span:last-child]:hidden sm:[&>span:last-child]:flex" />
		</a>

		<nav aria-label="Principal" class="hidden items-center gap-1 lg:flex">
			{#each site.nav as item}
				<a
					href={href('/' + item.href)}
					onclick={(e) => go(e, item.href)}
					class="nav-link relative rounded-full px-4 py-2 text-sm text-ivory/80 transition-colors hover:text-ivory"
					class:is-active={onHome && active === item.href}
				>
					{item.label}
				</a>
			{/each}
			<a href={href('/blog')} class="nav-link relative rounded-full px-4 py-2 text-sm text-ivory/80 transition-colors hover:text-ivory" class:is-active={!onHome}>Blog</a>
		</nav>

		<div class="relative z-[60] flex items-center gap-2">
			<button
				type="button"
				onclick={() => (a11yOpen = !a11yOpen)}
				class="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
				aria-label="Opciones de accesibilidad"
				aria-expanded={a11yOpen}
			>
				<Icon name="a11y" size={20} />
			</button>
			<a href={waLink()} target="_blank" rel="noopener" class="btn btn-gold hidden !py-3 sm:inline-flex" data-magnetic>Agendar</a>
			<button
				type="button"
				class="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 lg:hidden"
				aria-label={ui.menuOpen ? 'Cerrar menú' : 'Abrir menú'}
				aria-expanded={ui.menuOpen}
				aria-controls="mobile-menu"
				onclick={() => toggleMenu()}
			>
				<Icon name={ui.menuOpen ? 'close' : 'menu'} size={20} />
			</button>
		</div>
	</div>
</header>

<A11yPanel bind:open={a11yOpen} />

<div
	bind:this={menu}
	id="mobile-menu"
	class="fixed inset-0 z-[55] hidden flex-col justify-between bg-emerald px-[var(--gutter)] pt-28 pb-10 lg:hidden"
	style="clip-path: circle(0% at 92% 6%)"
	aria-hidden={!ui.menuOpen}
>
	<nav aria-label="Menú móvil" class="flex flex-col">
		{#each site.nav as item, i}
			<a href={href('/' + item.href)} onclick={(e) => go(e, item.href)} class="flex items-baseline justify-between overflow-hidden border-b border-ivory/10 py-3">
				<span class="m-item display block text-5xl">{item.label}</span>
				<span class="m-item block font-mono text-xs text-gold">0{i + 1}</span>
			</a>
		{/each}
		<a href={href('/blog')} onclick={() => toggleMenu(false)} class="flex items-baseline justify-between overflow-hidden border-b border-ivory/10 py-3">
			<span class="m-item display block text-5xl">Blog</span>
			<span class="m-item block font-mono text-xs text-gold">06</span>
		</a>
	</nav>
	<div class="flex flex-col gap-3">
		<a href={waLink()} target="_blank" rel="noopener" class="btn btn-gold w-full">Agendar por WhatsApp</a>
		<p class="text-center font-mono text-xs text-ivory/60">{site.contact.email}</p>
	</div>
</div>

<style>
	.header-glass {
		background: color-mix(in oklab, var(--color-ink) 72%, transparent);
		backdrop-filter: blur(14px) saturate(1.2);
		-webkit-backdrop-filter: blur(14px) saturate(1.2);
		border-radius: 0 0 1.25rem 1.25rem;
		box-shadow: 0 1px 0 color-mix(in oklab, var(--color-gold) 18%, transparent);
	}
	.nav-link::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: 2px;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--color-gold);
		transform: translateX(-50%) scale(0);
		transition: transform 0.4s var(--ease-out-expo);
	}
	.nav-link:hover::after,
	.nav-link.is-active::after {
		transform: translateX(-50%) scale(1);
	}
	.nav-link.is-active {
		color: var(--color-gold);
	}
</style>
