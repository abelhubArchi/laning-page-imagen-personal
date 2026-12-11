<script lang="ts">
	import { page } from '$app/state';
	import { href } from '#lib/links.ts';
</script>

<svelte:head><title>Página no encontrada · Hugo Santos Quelca</title><meta name="robots" content="noindex" /></svelte:head>

<section class="grid min-h-[90svh] place-items-center bg-ink px-6 pt-32 text-center">
	<div>
		<p class="display gold-text text-[clamp(7rem,25vw,16rem)] leading-none">{page.status}</p>
		<h1 class="display mt-4 text-4xl">Este camino no existe… todavía.</h1>
		<p class="mt-4 text-ivory/60">Toda gran trayectoria empieza por volver al inicio.</p>
		<div class="mt-10 flex flex-wrap justify-center gap-3">
			<a href={href('/')} class="btn btn-gold">Volver al inicio</a>
		</div>
	</div>
</section>
