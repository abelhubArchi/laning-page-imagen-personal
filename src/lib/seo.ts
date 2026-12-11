import { site } from './site.ts';

/** Ruta base (BASE_PATH) inyectada por Vite en tiempo de build */
export const BASE: string = import.meta.env.BASE_PATH_PUBLIC ?? '';

export function absUrl(path: string) {
	const p = path.endsWith('/') ? path : `${path}/`;
	return `${site.domain}${BASE}${p === '//' ? '/' : p}`;
}

export function personJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.name,
		alternateName: site.shortName,
		jobTitle: 'Abogado · Fundador y CEO de Casa Legal Inmobiliaria',
		description: site.description,
		url: absUrl('/'),
		image: site.emblem,
		email: site.contact.email,
		telephone: site.contact.phone,
		honorificPrefix: 'Dr.',
		knowsAbout: site.pillars.map((p) => p.title),
		alumniOf: [
			{ '@type': 'CollegeOrUniversity', name: 'Universidad Mayor de San Andrés' },
			{ '@type': 'CollegeOrUniversity', name: 'Universidad Andina Simón Bolívar' }
		],
		hasCredential: [
			{ '@type': 'EducationalOccupationalCredential', name: 'Doctorado en Derecho Constitucional', dateCreated: '2018' },
			{ '@type': 'EducationalOccupationalCredential', name: 'Magíster en Derecho Civil y Corporativo', dateCreated: '2015' }
		],
		worksFor: { '@type': 'Organization', name: 'Casa Legal Inmobiliaria', url: site.domain },
		workLocation: site.offices.map((o) => ({
			'@type': 'Place',
			name: `Oficina ${o.name}`,
			address: { '@type': 'PostalAddress', streetAddress: o.address, addressCountry: 'BO' }
		})),
		sameAs: site.socials.map((s) => s.href)
	};
}

export function bookJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Book',
		name: site.book.title,
		author: { '@type': 'Person', name: site.name },
		inLanguage: 'es',
		about: 'Derecho urbano, saneamiento y regularización de la propiedad en Bolivia'
	};
}
