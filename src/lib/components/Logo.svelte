<script lang="ts">
	let {
		size = 44,
		wordmark = true,
		class: klass = '',
		id = 'logo'
	}: { size?: number; wordmark?: boolean; class?: string; id?: string } = $props();
</script>

<!-- Monograma HQ (inspirado en su emblema): sello circular con dos ramas de laurel -->
<span class="inline-flex items-center gap-3 {klass}">
	<svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" class="logo-mark shrink-0">
		<defs>
			<linearGradient id="{id}-g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
				<stop offset="0" stop-color="#f1dc9c" />
				<stop offset=".55" stop-color="#c9a24b" />
				<stop offset="1" stop-color="#8f6f2a" />
			</linearGradient>
		</defs>
		<g stroke="url(#{id}-g)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
			<path d="M32 3 A29 29 0 1 1 31.99 3" />
			<path d="M14 46 C9 38 9 26 15 18" />
			<path d="M50 46 C55 38 55 26 49 18" />
			<path d="M12.5 40 l-4 -1.5 M11 33 l-4 -0.5 M11.5 26 l-3.5 1 M14 20 l-3 2" />
			<path d="M51.5 40 l4 -1.5 M53 33 l4 -0.5 M52.5 26 l3.5 1 M50 20 l3 2" />
			<path d="M24 52 H40" />
		</g>
		<text
			x="32"
			y="37.5"
			text-anchor="middle"
			font-family="Cormorant Garamond, serif"
			font-size="19"
			font-style="italic"
			font-weight="600"
			fill="url(#{id}-g)"
			class="logo-txt">HQ</text
		>
	</svg>
	{#if wordmark}
		<span class="flex flex-col leading-none">
			<span class="font-display text-[1.35rem] font-semibold tracking-tight">Hugo Santos Quelca</span>
			<span class="mt-1 font-mono text-[0.55rem] tracking-[0.42em] text-gold uppercase">Abogado · Mentor</span>
		</span>
	{/if}
</span>
