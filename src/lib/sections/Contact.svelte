<script lang="ts">
	/** Oficinas + formulario que abre WhatsApp + tarjeta de contacto descargable (vCard) */
	import { site, waLink } from '#lib/site.ts';
	import { absUrl } from '#lib/seo.ts';
	import { fx } from '#lib/fx.ts';
	import Icon from '#lib/components/Icon.svelte';

	let name = $state('');
	let topic = $state('Consulta legal');
	let msg = $state('');
	let sent = $state(false);

	const topics = ['Consulta legal', 'Mentoría', 'Conferencia o capacitación', 'Libro', 'Prensa o entrevista', 'Otro'];

	function submit(e: SubmitEvent) {
		e.preventDefault();
		const text = [`Hola Dr. Hugo Santos, mi nombre es ${name}.`, `Motivo: ${topic}.`, msg && `\n${msg}`].filter(Boolean).join(' ');
		window.open(waLink(text), '_blank', 'noopener');
		sent = true;
	}

	/** Genera la vCard en el navegador: nada se descarga de internet */
	function saveContact() {
		const vcf = [
			'BEGIN:VCARD',
			'VERSION:3.0',
			'N:Quelca Quelca;Hugo Santos;;Dr.;',
			`FN:${site.name}`,
			'ORG:Casa Legal Inmobiliaria',
			'TITLE:Abogado · Fundador y CEO',
			`TEL;TYPE=CELL:${site.contact.phone.replace(/\s/g, '')}`,
			`TEL;TYPE=WORK:+${site.contact.whatsapp}`,
			`EMAIL:${site.contact.email}`,
			`ADR;TYPE=WORK:;;${site.offices[0].address};La Paz;;;Bolivia`,
			`URL:${absUrl('/')}`,
			'END:VCARD'
		].join('\r\n');
		const url = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard' }));
		const a = document.createElement('a');
		a.href = url;
		a.download = 'Hugo-Santos-Quelca.vcf';
		a.click();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
	}
</script>

<section id="contacto" class="relative overflow-hidden bg-ink py-28 md:py-40" use:fx aria-labelledby="c-title">
	<div class="wrap">
		<div class="grid gap-16 lg:grid-cols-12">
			<div class="lg:col-span-5">
				<p class="eyebrow mb-6">Contacto</p>
				<h2 id="c-title" class="display h-lg" data-split>Conversemos <span class="gold-text italic">con calma</span>.</h2>
				<p class="lead mt-6" data-reveal>Cuéntale brevemente el motivo y se abrirá WhatsApp con tu mensaje listo. Este sitio no guarda tus datos.</p>

				<div class="mt-10 grid gap-3" data-reveal="stagger">
					<a href="tel:{site.contact.phone.replace(/\s/g, '')}" class="flex items-center gap-4 text-ivory/80 hover:text-gold"><Icon name="phone" size={20} class="text-gold" />{site.contact.phone}</a>
					<a href={waLink()} target="_blank" rel="noopener" class="flex items-center gap-4 text-ivory/80 hover:text-gold"><Icon name="whatsapp" size={20} class="text-gold" />{site.contact.whatsappDisplay}</a>
					<a href="mailto:{site.contact.email}" class="flex items-center gap-4 break-all text-ivory/80 hover:text-gold"><Icon name="mail" size={20} class="text-gold" />{site.contact.email}</a>
				</div>
				<button type="button" onclick={saveContact} class="btn btn-ghost mt-8" data-magnetic>
					<Icon name="vcard" size={18} /> Guardar contacto en mi teléfono
				</button>
			</div>

			<form class="grid gap-8 self-start rounded-[2rem] border border-ivory/10 bg-ink-2 p-6 sm:p-10 lg:col-span-7" onsubmit={submit} data-reveal>
				<div class="grid gap-8 sm:grid-cols-2">
					<label class="block min-w-0">
						<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">Tu nombre</span>
						<input class="field" bind:value={name} autocomplete="name" placeholder="Nombre y apellido" required />
					</label>
					<label class="block min-w-0">
						<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">Motivo</span>
						<select class="field" bind:value={topic}>
							{#each topics as t}<option>{t}</option>{/each}
						</select>
					</label>
				</div>
				<label class="block min-w-0">
					<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">Mensaje</span>
					<textarea class="field min-h-32 resize-y" bind:value={msg} placeholder="Cuéntale brevemente. Los detalles sensibles, mejor en persona."></textarea>
				</label>
				<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<p class="text-xs text-ivory/50">Se abrirá WhatsApp en una nueva pestaña.</p>
					<button type="submit" class="btn btn-gold" data-magnetic data-cursor="Enviar"><Icon name="whatsapp" size={18} /> Enviar por WhatsApp</button>
				</div>
				{#if sent}<p class="text-sm text-emerald-3" role="status">Listo. Si WhatsApp no se abrió, escribe a {site.contact.whatsappDisplay}.</p>{/if}
			</form>
		</div>

		<!-- Oficinas -->
		<div class="mt-24">
			<p class="eyebrow mb-8">Oficinas</p>
			<div class="grid gap-4 md:grid-cols-3" data-reveal="stagger">
				{#each site.offices as o}
					<a href={o.maps} target="_blank" rel="noopener" class="office card group flex flex-col justify-between gap-10 p-8" data-tilt data-cursor="Mapa">
						<div class="flex items-start justify-between">
							<h3 class="display text-4xl">{o.name}</h3>
							<span class="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:text-gold"><Icon name="arrow-up-right" size={18} /></span>
						</div>
						<p class="text-sm leading-relaxed text-ivory/65">{o.address}</p>
					</a>
				{/each}
			</div>
		</div>

		<!-- Ecosistema Casa Legal -->
		<div class="mt-24 grid gap-4 md:grid-cols-2" data-reveal="stagger">
			{#each site.ecosystem as e}
				<a href={e.href} class="group flex items-center justify-between gap-6 border-t border-ivory/10 py-8">
					<div>
						<p class="display text-3xl transition-colors group-hover:text-gold md:text-4xl">{e.label}</p>
						<p class="mt-1 text-ivory/55">{e.text}</p>
					</div>
					<Icon name="arrow" size={26} class="shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-2" />
				</a>
			{/each}
		</div>
	</div>
</section>
