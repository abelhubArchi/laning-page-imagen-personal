/**
 * ============================================================
 *  DATOS EDITABLES — Landing de Hugo Santos Quelca Quelca
 * ============================================================
 *  Fuente: casalegalbolivia.com/hugosantosquelca
 *  · Lo marcado "REEMPLAZAR" no figuraba en el sitio original.
 *  · Lo marcado "propuesta" es redacción nueva basada en los datos
 *    reales (títulos, libro, frase, oficinas): revisar antes de publicar.
 */

const ORIGIN = 'https://www.casalegalbolivia.com';

export const site = {
	name: 'Hugo Santos Quelca Quelca',
	shortName: 'Hugo Santos Quelca',
	initials: 'HQ',
	role: 'Abogado · Doctor en Derecho Constitucional',
	/** Eslogan del hero (propuesta) */
	slogan: 'Formar criterio. Construir certeza. Dejar legado.',
	subtitle:
		'Abogado, docente de vocación y fundador de Casa Legal. Acompaña a personas, familias y desarrolladores a construir sobre suelo jurídico firme, y a nuevas generaciones de abogados a encontrar su propia voz.',
	description:
		'Hugo Santos Quelca Quelca: Doctor en Derecho Constitucional (UMSA), Magíster en Derecho Civil y Corporativo (UASB), fundador y CEO de Casa Legal Inmobiliaria y autor del Tratado de Derecho Urbano y Saneamiento. La Paz y El Alto, Bolivia.',

	/** Frase real del sitio original */
	quote: {
		text: 'La verdadera innovación nace en la intersección de la audacia y la precisión legal.',
		/** continuación (paráfrasis de la frase original) */
		tail: 'Así se moldea el desarrollo de una ciudad: garantizando seguridad jurídica en cada paso.'
	},

	domain: ORIGIN,

	/**
	 * REEMPLAZAR: retrato profesional de Hugo (vertical, idealmente 1200×1500).
	 * Copia la foto a /static (ej. static/hugo.jpg) y pon aquí 'hugo.jpg'.
	 * Mientras esté vacío se muestra un marco con su monograma.
	 */
	portrait: '',
	/**
	 * Emblema "HQ Santos Quelca" del sitio actual. Es una ruta con "hash"
	 * de su build: si el sitio principal se vuelve a publicar podría cambiar.
	 * Lo ideal es copiarlo a /static y cambiar esta ruta.
	 */
	emblem: `${ORIGIN}/_app/immutable/assets/hqsantosquelca.5VXYPdIi.png`,

	contact: {
		/** WhatsApp que usa el sitio original en su pie de página */
		whatsapp: '59178277770',
		whatsappDisplay: '+591 782 77770',
		phone: '+591 79607574',
		email: 'contacto@casalegal.com',
		hours: 'REEMPLAZAR horario de atención'
	},

	socials: [
		{ label: 'Facebook', href: 'https://www.facebook.com/share/1851Z67332/?mibextid=wwXIfr' },
		{ label: 'Instagram', href: 'https://www.instagram.com/casa.legal.inmobi' },
		{ label: 'TikTok', href: 'https://www.tiktok.com/@casa.legal.inmobi' }
	],

	nav: [
		{ label: 'Trayectoria', href: '#trayectoria' },
		{ label: 'Especialidades', href: '#especialidades' },
		{ label: 'Obra', href: '#obra' },
		{ label: 'Mentoría', href: '#mentoria' },
		{ label: 'Contacto', href: '#contacto' }
	],

	/** Manifiesto (propuesta, inspirada en "Excelencia & Legado") */
	manifesto:
		'El Derecho no es un muro: es el plano sobre el que se construye una vida, una familia, una ciudad. Mi trabajo es leer ese plano con precisión, explicarlo con claridad y tener la audacia de usarlo para abrir caminos. Y enseñar a otros a hacerlo mejor que yo.',

	timeline: [
		{
			year: '—',
			title: 'Licenciatura en Derecho',
			place: 'REEMPLAZAR universidad y año',
			text: 'El inicio del camino. Completar con el año y la casa de estudios.'
		},
		{
			year: '2015',
			title: 'Magíster en Derecho Civil y Corporativo',
			place: 'Universidad Andina Simón Bolívar',
			text: 'Especialización en contratos, sociedades y el derecho que sostiene a la empresa y al patrimonio.'
		},
		{
			year: '2018',
			title: 'Doctorado en Derecho Constitucional',
			place: 'Universidad Mayor de San Andrés',
			text: 'El grado académico más alto, en la rama que ordena a todas las demás: la Constitución.'
		},
		{
			year: 'Obra',
			title: 'Tratado de Derecho Urbano y Saneamiento',
			place: 'Autor',
			text: 'Una guía sobre regularización de la propiedad y el marco legal del desarrollo inmobiliario en Bolivia.'
		},
		{
			year: 'Hoy',
			title: 'Fundador y CEO de Casa Legal Inmobiliaria',
			place: 'La Paz · El Alto',
			text: 'Donde la precisión legal y el desarrollo urbano se encuentran, con tres oficinas al servicio de sus clientes.'
		}
	],

	stats: [
		{ value: 2, label: 'Grados de posgrado', note: 'Doctorado y Maestría' },
		{ value: 1, label: 'Tratado publicado', note: 'Derecho Urbano y Saneamiento' },
		{ value: 3, label: 'Oficinas', note: 'La Paz, Miraflores y El Alto' },
		{ value: null, label: 'Años de ejercicio', note: 'REEMPLAZAR' }
	] as { value: number | null; label: string; note: string }[],

	/** Especialidades (derivadas de sus grados, su libro y su empresa) */
	pillars: [
		{
			key: 'urbano',
			n: '01',
			title: 'Derecho Urbano y Saneamiento',
			short: 'Regularizar para poder construir.',
			text: 'Saneamiento de derecho propietario, regularización de lotes y construcciones, aprobación de planos y la ruta completa hasta Derechos Reales. Es el tema de su tratado.',
			doc: 'Folio real · Saneamiento',
			lines: ['Estudio de títulos y antecedentes', 'Regularización técnica y legal', 'Inscripción en Derechos Reales']
		},
		{
			key: 'constitucional',
			n: '02',
			title: 'Derecho Constitucional',
			short: 'La norma que ordena todas las demás.',
			text: 'Defensa de derechos fundamentales, acciones de defensa y análisis de constitucionalidad. El área de su doctorado en la UMSA.',
			doc: 'Acción de defensa',
			lines: ['Identificación del derecho vulnerado', 'Vía y plazos aplicables', 'Estrategia y fundamentación']
		},
		{
			key: 'civil',
			n: '03',
			title: 'Derecho Civil y Corporativo',
			short: 'Contratos que protegen, empresas que perduran.',
			text: 'Contratos, sociedades, sucesiones y patrimonio. Seguridad jurídica para familias y empresas. El área de su maestría en la UASB.',
			doc: 'Contrato · Revisión',
			lines: ['Cláusulas de riesgo', 'Garantías y plazos', 'Forma y registro']
		},
		{
			key: 'inmobiliario',
			n: '04',
			title: 'Desarrollo Inmobiliario',
			short: 'Del lote al proyecto, sin sorpresas.',
			text: 'Asesoría legal a quienes compran, venden, alquilan o desarrollan proyectos: revisión de títulos, compraventa, anticrético y estructuración de proyectos. La experiencia de Casa Legal Inmobiliaria.',
			doc: 'Due diligence',
			lines: ['Gravámenes y restricciones', 'Situación municipal', 'Cierre seguro de la operación']
		}
	],

	/** Principios (propuesta: inspirados en su frase y en "Excelencia & Legado") */
	principles: [
		{ k: 'Audacia', v: 'Ver la oportunidad donde otros solo ven un trámite.' },
		{ k: 'Precisión', v: 'Cada palabra de un contrato construye o derrumba.' },
		{ k: 'Excelencia', v: 'Hacer bien lo pequeño para merecer lo grande.' },
		{ k: 'Legado', v: 'El éxito se mide en las personas que formas.' }
	],

	book: {
		title: 'Tratado de Derecho Urbano y Saneamiento',
		author: 'Hugo Santos Quelca Quelca',
		text: 'Una guía integral sobre la regularización de la propiedad y el marco legal del desarrollo inmobiliario en Bolivia. Pensada para abogados, arquitectos, desarrolladores y propietarios que necesitan entender cómo convertir un lote en un derecho seguro.',
		details: 'Editorial, año y puntos de venta: REEMPLAZAR'
	},

	/** Mentoría y formación (propuesta: confirmar qué ofrece realmente) */
	mentor: {
		intro:
			'Detrás de cada abogado sólido hubo alguien que le enseñó a pensar. Hugo comparte lo aprendido en las aulas de posgrado, en los tribunales y en la construcción de su propia firma.',
		offers: [
			{
				icon: 'compass',
				title: 'Mentoría a jóvenes abogados',
				text: 'Acompañamiento para quienes empiezan: cómo especializarse, cómo construir clientela y cómo ejercer con ética.'
			},
			{
				icon: 'spark',
				title: 'Conferencias y capacitaciones',
				text: 'Charlas para universidades, colegios de abogados, empresas y gremios sobre derecho urbano, saneamiento y seguridad jurídica.'
			},
			{
				icon: 'briefcase',
				title: 'Consejo estratégico',
				text: 'Para desarrolladores, empresas y familias que enfrentan una decisión legal grande y necesitan una mirada experimentada.'
			}
		]
	},

	/** "¿Dónde estás hoy?": orientador de mentoría (propuesta) */
	paths: [
		{
			id: 'estudiante',
			label: 'Estudio Derecho o acabo de titularme',
			advice: 'Domina primero lo básico con rigor: un buen contrato y un buen escrito valen más que mil teorías. Elige un área y profundiza.',
			next: ['Mentoría a jóvenes abogados', 'El Tratado como guía práctica'],
			msg: 'Hola Dr. Hugo, soy estudiante/egresado de Derecho y me interesa su mentoría.'
		},
		{
			id: 'abogado',
			label: 'Ya ejerzo y quiero especializarme',
			advice: 'Especializarse es una decisión estratégica: elige un área donde haya necesidad real y pocas respuestas claras. El derecho urbano es una de ellas.',
			next: ['Mentoría para especialización', 'Capacitación en saneamiento y derecho urbano'],
			msg: 'Hola Dr. Hugo, soy abogado/a en ejercicio y quiero especializarme. Me interesa su mentoría.'
		},
		{
			id: 'proyecto',
			label: 'Tengo un proyecto o un inmueble',
			advice: 'Antes de invertir un boliviano más, confirma que el suelo jurídico está firme: títulos, gravámenes, planos y registro.',
			next: ['Revisión legal del inmueble', 'Consejo estratégico para el proyecto'],
			msg: 'Hola Dr. Hugo, tengo un proyecto/inmueble y quisiera una revisión legal.'
		},
		{
			id: 'institucion',
			label: 'Represento a una institución',
			advice: 'Formar a tu equipo en seguridad jurídica es una inversión que previene conflictos costosos.',
			next: ['Conferencia o taller a medida', 'Capacitación para equipos'],
			msg: 'Hola Dr. Hugo, represento a una institución y quisiéramos invitarlo a una conferencia o capacitación.'
		}
	],

	offices: [
		{
			name: 'La Paz',
			address: 'Av. Federico Zuazo y Calle Reyes Ortiz Nº 73, Edificio Gundlach, Piso 10, Of. 1001',
			maps: 'https://maps.google.com/?q=Av.+Federico+Zuazo+y+Calle+Reyes+Ortiz+Nro.+73,+Edificio+GUNDLACH+Piso+10,+Of.+1001,+La+Paz'
		},
		{
			name: 'Miraflores',
			address: 'Calle Genaro Gamarra, entre Av. Busch y Calle Díaz Romero (a pasos de la Calle J. Cisneros)',
			maps: 'https://maps.app.goo.gl/KaCaFeQsTUouQjqF8'
		},
		{
			name: 'El Alto',
			address: 'Av. Satélite Nº 2020, Edificio Torre CAUSAE, 6º piso, Zona 12 de Octubre (a unas cuadras de Derechos Reales)',
			maps: 'https://maps.google.com/?q=Av.+Sat%C3%A9lite+Nro.+2020,+Edificio+Torre+CAUSAE+6to.+Piso,+Zona+12+de+Octubre,+El+Alto'
		}
	],

	ecosystem: [
		{ label: 'Casa Legal Inmobiliaria', text: 'Compra, venta y alquiler con respaldo legal.', href: `${ORIGIN}/` },
		{ label: 'Fundación Casa Legal', text: 'Asesoría legal gratuita para quien más lo necesita.', href: `${ORIGIN}/fundacion/` }
	]
};

export function waLink(msg = 'Hola Dr. Hugo Santos, quisiera agendar una conversación.') {
	return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
}
