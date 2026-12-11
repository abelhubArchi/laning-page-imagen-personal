<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	type Prefs = { scale: number; hc: boolean; dys: boolean; reduce: boolean };
	let prefs: Prefs = $state({ scale: 1, hc: false, dys: false, reduce: false });
	let speaking = $state(false);
	let canSpeak = $state(false);

	function apply(save = true) {
		const root = document.documentElement;
		root.style.setProperty('--a11y-scale', String(prefs.scale));
		root.classList.toggle('hc', prefs.hc);
		root.classList.toggle('dys', prefs.dys);
		root.classList.toggle('reduce-motion', prefs.reduce);
		if (save) {
			try {
				localStorage.setItem('hsq-a11y', JSON.stringify(prefs));
			} catch {}
		}
	}

	onMount(() => {
		canSpeak = 'speechSynthesis' in window;
		try {
			const raw = localStorage.getItem('hsq-a11y');
			if (raw) prefs = { ...prefs, ...JSON.parse(raw) };
		} catch {}
		apply(false);
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (open = false);
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('keydown', onKey);
			if (canSpeak) speechSynthesis.cancel();
		};
	});

	function setScale(d: number) {
		prefs.scale = Math.min(1.4, Math.max(0.9, +(prefs.scale + d).toFixed(2)));
		apply();
	}
	function toggle(k: 'hc' | 'dys' | 'reduce') {
		prefs[k] = !prefs[k];
		apply();
		if (k === 'reduce') location.reload();
	}

	function speak() {
		if (!canSpeak) return;
		if (speaking) {
			speechSynthesis.cancel();
			speaking = false;
			return;
		}
		const main = document.querySelector('main');
		const text = (main?.innerText ?? '').replace(/\s+/g, ' ').slice(0, 12000);
		const u = new SpeechSynthesisUtterance(text);
		u.lang = 'es-BO';
		const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith('es'));
		if (voice) u.voice = voice;
		u.rate = 1;
		u.onend = () => (speaking = false);
		speechSynthesis.speak(u);
		speaking = true;
	}
</script>

{#if open}
	<div
		class="fixed top-20 right-[var(--gutter)] z-[70] w-[min(22rem,calc(100vw-2rem))] rounded-3xl border border-gold/30 bg-ink-2/95 p-6 shadow-2xl backdrop-blur-xl"
		role="dialog"
		aria-label="Accesibilidad"
	>
		<div class="mb-5 flex items-center justify-between">
			<p class="eyebrow">Accesibilidad</p>
			<button type="button" class="text-ivory/60 hover:text-gold" onclick={() => (open = false)} aria-label="Cerrar">
				<Icon name="close" size={18} />
			</button>
		</div>

		<div class="mb-4 flex items-center justify-between">
			<span class="text-sm">Tamaño de texto</span>
			<div class="flex items-center gap-2">
				<button type="button" class="a-btn" onclick={() => setScale(-0.1)} aria-label="Reducir texto">A−</button>
				<span class="w-12 text-center font-mono text-xs">{Math.round(prefs.scale * 100)}%</span>
				<button type="button" class="a-btn" onclick={() => setScale(0.1)} aria-label="Aumentar texto">A+</button>
			</div>
		</div>

		{#each [['hc', 'Alto contraste'], ['dys', 'Lectura espaciada'], ['reduce', 'Reducir movimiento']] as [k, label]}
			<label class="flex cursor-pointer items-center justify-between border-t border-ivory/10 py-3 text-sm">
				{label}
				<input
					type="checkbox"
					class="peer sr-only"
					checked={prefs[k as 'hc']}
					onchange={() => toggle(k as 'hc' | 'dys' | 'reduce')}
				/>
				<span class="relative h-6 w-11 rounded-full bg-ivory/15 transition-colors peer-checked:bg-gold peer-focus-visible:outline-2 peer-focus-visible:outline-gold after:absolute after:top-1 after:left-1 after:h-4 after:w-4 after:rounded-full after:bg-ivory after:transition-transform peer-checked:after:translate-x-5"></span>
			</label>
		{/each}

		{#if canSpeak}
			<button type="button" class="btn btn-ghost mt-4 w-full !py-3 text-sm" onclick={speak}>
				<Icon name={speaking ? 'stop' : 'speaker'} size={18} />
				{speaking ? 'Detener lectura' : 'Escuchar esta página'}
			</button>
		{/if}
	</div>
{/if}

<style>
	.a-btn {
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 999px;
		border: 1px solid color-mix(in oklab, var(--color-ivory) 20%, transparent);
		font-weight: 600;
	}
	.a-btn:hover {
		border-color: var(--color-gold);
		color: var(--color-gold);
	}
</style>
