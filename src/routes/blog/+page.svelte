<script lang="ts">
	import { site, waLink } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/Icon.svelte';

	/** Temas previstos (propuesta). Los artículos reales se agregan aquí. */
	const topics = [
		{ k: 'Derecho urbano', v: 'Saneamiento, planos, Derechos Reales y regularización.' },
		{ k: 'Derecho constitucional', v: 'Derechos fundamentales explicados con claridad.' },
		{ k: 'Ejercicio profesional', v: 'Reflexiones para abogados que empiezan y que crecen.' }
	];
</script>

<Seo title="Blog personal" path="/blog/" description="Artículos y reflexiones de Hugo Santos Quelca Quelca sobre derecho urbano, constitucional y ejercicio profesional." />

<section class="grain relative min-h-[100svh] overflow-hidden bg-ink pt-40 pb-28" use:fx>
	<div class="wrap">
		<p class="eyebrow mb-6">Últimos artículos y reflexiones</p>
		<h1 class="display h-xl" data-split>Blog <span class="gold-text italic">personal</span></h1>
		<p class="lead mt-8" data-reveal>Pronto se publicarán aquí nuevos artículos. Mientras tanto, estos son los temas sobre los que escribirá.</p>

		<div class="mt-16 grid gap-4 md:grid-cols-3" data-reveal="stagger">
			{#each topics as t, i}
				<article class="card flex min-h-64 flex-col justify-between p-8" data-tilt>
					<span class="font-mono text-xs text-gold">0{i + 1} · Próximamente</span>
					<div>
						<h2 class="display text-4xl">{t.k}</h2>
						<p class="mt-3 text-ivory/60">{t.v}</p>
					</div>
				</article>
			{/each}
		</div>

		<div class="mt-16 flex flex-col gap-3 sm:flex-row">
			<a href={waLink('Hola Dr. Hugo, quisiera recibir sus nuevos artículos cuando los publique.')} target="_blank" rel="noopener" class="btn btn-gold" data-magnetic>
				<Icon name="whatsapp" size={18} /> Avisarme de nuevos artículos
			</a>
			<a href={href('/')} class="btn btn-ghost">Volver a {site.shortName}</a>
		</div>
	</div>
</section>
