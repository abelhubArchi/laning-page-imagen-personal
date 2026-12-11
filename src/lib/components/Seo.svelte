<script lang="ts">
	import { site } from '#lib/site.ts';
	import { absUrl, personJsonLd } from '#lib/seo.ts';

	let {
		title,
		description = site.description,
		path = '/',
		jsonld = []
	}: { title: string; description?: string; path?: string; jsonld?: object[] } = $props();

	const fullTitle = $derived(title === site.name ? `${site.name} · Abogado, autor y mentor` : `${title} · ${site.name}`);
	const url = $derived(absUrl(path));
	const image = absUrl('/') + 'og.png';
	const ld = $derived(
		[personJsonLd(), ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</` + 'script>').join('')
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="profile" />
	<meta property="profile:first_name" content="Hugo Santos" />
	<meta property="profile:last_name" content="Quelca Quelca" />
	<meta property="og:locale" content="es_BO" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	{@html ld}
</svelte:head>
