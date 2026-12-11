<script lang="ts">
	import { site, waLink } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';
	import { onMount } from 'svelte';
	import { gsap, prefersReduced } from '#lib/motion.ts';

	let foot: HTMLElement;
	// El pie "emerge" desde abajo, como si estuviera debajo de la página
	onMount(() => {
		if (prefersReduced()) return;
		const t = gsap.fromTo(
			foot.querySelector('.ft-inner'),
			{ yPercent: -35, autoAlpha: 0.3 },
			{ yPercent: 0, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: foot, start: 'top bottom', end: 'top 25%', scrub: true } }
		);
		return () => {
			t.scrollTrigger?.kill();
			t.kill();
		};
	});

	const year = new Date().getFullYear();
</script>

<footer bind:this={foot} class="relative overflow-hidden border-t border-gold/15 bg-ink pt-24" use:fx>
<div class="ft-inner">
	<div class="wrap grid gap-14 lg:grid-cols-12">
		<div class="lg:col-span-5">
			<Logo size={56} id="ftr" />
			<p class="display mt-8 max-w-md text-3xl leading-tight text-ivory/90 italic">“{site.quote.text}”</p>
			<a href={waLink()} target="_blank" rel="noopener" class="btn btn-gold mt-8" data-magnetic>
				<Icon name="whatsapp" size={18} /> Agendar una conversación
			</a>
		</div>

		<nav class="lg:col-span-2" aria-label="Secciones">
			<p class="eyebrow mb-5">Secciones</p>
			<ul class="grid gap-2 text-ivory/70">
				{#each site.nav as n}<li><a class="hover:text-gold" href={href('/' + n.href)}>{n.label}</a></li>{/each}
				<li><a class="hover:text-gold" href={href('/blog')}>Blog</a></li>
			</ul>
		</nav>

		<div class="lg:col-span-2">
			<p class="eyebrow mb-5">Casa Legal</p>
			<ul class="grid gap-2 text-ivory/70">
				{#each site.ecosystem as e}<li><a class="hover:text-gold" href={e.href}>{e.label}</a></li>{/each}
				{#each site.socials as s}<li><a class="hover:text-gold" href={s.href} target="_blank" rel="noopener">{s.label}</a></li>{/each}
			</ul>
		</div>

		<address class="not-italic lg:col-span-3">
			<p class="eyebrow mb-5">Contacto</p>
			<ul class="grid gap-3 text-ivory/70">
				<li class="flex gap-3"><Icon name="phone" size={18} class="mt-1 shrink-0 text-gold" /><a href="tel:{site.contact.phone.replace(/\s/g, '')}" class="hover:text-gold">{site.contact.phone}</a></li>
				<li class="flex gap-3"><Icon name="whatsapp" size={18} class="mt-1 shrink-0 text-gold" /><a href={waLink()} target="_blank" rel="noopener" class="hover:text-gold">{site.contact.whatsappDisplay}</a></li>
				<li class="flex gap-3"><Icon name="mail" size={18} class="mt-1 shrink-0 text-gold" /><a href="mailto:{site.contact.email}" class="break-all hover:text-gold">{site.contact.email}</a></li>
				<li class="flex gap-3"><Icon name="pin" size={18} class="mt-1 shrink-0 text-gold" /><span>Oficinas en La Paz, Miraflores y El Alto</span></li>
			</ul>
		</address>
	</div>

	<div class="wrap mt-20 overflow-hidden" aria-hidden="true">
		<p class="display gold-text text-center text-[clamp(3.2rem,15vw,15rem)] leading-[0.85] whitespace-nowrap select-none" data-parallax="0.15">
			Santos Quelca
		</p>
	</div>

	<div class="wrap flex flex-col gap-2 border-t border-ivory/10 py-8 text-xs text-ivory/50 sm:flex-row sm:justify-between">
		<p>© {year} {site.name}. Todos los derechos reservados.</p>
		<p class="font-mono tracking-widest uppercase">Excelencia &amp; Legado</p>
	</div>
</div>
</footer>
