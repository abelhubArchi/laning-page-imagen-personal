<script lang="ts">
	import { onMount } from 'svelte';
	import { site } from '#lib/site.ts';
	import { bookJsonLd } from '#lib/seo.ts';
	import { gsap, ScrollTrigger, prefersReduced } from '#lib/motion.ts';
	import { scaleIn } from '#lib/fx.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import Manifesto from '#lib/sections/Manifesto.svelte';
	import Timeline from '#lib/sections/Timeline.svelte';
	import Stats from '#lib/sections/Stats.svelte';
	import Horizon from '#lib/sections/Horizon.svelte';
	import Pillars from '#lib/sections/Pillars.svelte';
	import Echo from '#lib/sections/Echo.svelte';
	import Book from '#lib/sections/Book.svelte';
	import Principles from '#lib/sections/Principles.svelte';
	import Mentor from '#lib/sections/Mentor.svelte';
	import Contact from '#lib/sections/Contact.svelte';

	const words = ['Audacia', 'Precisión', 'Excelencia', 'Legado', 'Criterio', 'Certeza'];
	let track: HTMLDivElement;

	// Cinta que acelera, se inclina y cambia de sentido según la velocidad del scroll
	onMount(() => {
		if (prefersReduced()) return;
		const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
		const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' });
		let dir = 1;
		const st = ScrollTrigger.create({
			start: 0,
			end: 'max',
			onUpdate: (self) => {
				const v = self.getVelocity();
				if (self.direction !== dir) dir = self.direction;
				gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 8)), duration: 0.2, overwrite: true });
				gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' });
				skew(gsap.utils.clamp(-10, 10, -v / 300));
			}
		});
		return () => {
			st.kill();
			loop.kill();
		};
	});
</script>

<Seo title={site.name} jsonld={[bookJsonLd()]} />

<Hero />

<div class="overflow-hidden border-y border-gold/20 bg-ink py-6" aria-hidden="true">
	<div bind:this={track} class="flex w-max">
		{#each [0, 1] as _}
			{#each words as w}
				<span class="display flex items-center gap-12 pr-12 text-4xl whitespace-nowrap text-ivory/80 italic md:text-6xl">{w}<span class="text-xl text-gold not-italic">✦</span></span>
			{/each}
		{/each}
	</div>
</div>

<Manifesto />
<Timeline />

<div class="bg-ink">
	<div use:scaleIn class="origin-top overflow-hidden"><Stats /></div>
</div>

<Horizon />
<Pillars />
<Echo />

<div class="bg-ink">
	<div use:scaleIn class="origin-top overflow-hidden"><Book /></div>
</div>

<Principles />

<div class="bg-ink">
	<div use:scaleIn class="origin-top overflow-hidden"><Mentor /></div>
</div>

<Contact />
