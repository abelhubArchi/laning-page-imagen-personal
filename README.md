# Landing · Hugo Santos Quelca Quelca

Landing personal (abogado, autor y mentor) para publicar en
**https://www.casalegalbolivia.com/hugosantosquelca/**

Hecha con SvelteKit + Svelte 5 + Tailwind 4 + GSAP + Lenis + Three.js.
Es 100 % estática: el build genera HTML listo para subir al hosting.

## Cómo verla

```bash
npm install      # solo la primera vez
npm run dev      # abre la URL que muestra la terminal + /hugosantosquelca/
```

## Cómo publicarla

```bash
npm run build
```

Sube **el contenido** de la carpeta `build/` a la carpeta `/hugosantosquelca/` del hosting.
Si la publicas en otra ruta o en un subdominio: `BASE_PATH="" npm run build` (subdominio)
o `BASE_PATH="/otra-ruta" npm run build`.

> Ojo: tu sitio actual tiene un blog en `/hugosantosquelca/blog`. Esta landing incluye una
> página `blog/` provisional ("próximamente"). Si ya tienes artículos ahí, no la sobrescribas.

## Secciones

1. Pantalla de carga con el monograma **HQ** (se dibuja en dorado).
2. Hero 3D: esfera de "polvo de oro" con órbitas que reacciona al mouse y al scroll.
3. Cinta con sus principios.
4. **Excelencia & Legado**: su frase real y su emblema "HQ Santos Quelca".
5. **Trayectoria**: línea de tiempo horizontal fijada (en escritorio) con línea dorada que se dibuja.
6. Cifras reales (2 posgrados, 1 tratado, 3 oficinas).
7. **Especialidades**: la lista cambia un "expediente" fijo.
8. **Obra**: el Tratado en un libro 3D que gira con el scroll.
9. Principios (tarjetas con brillo e inclinación).
10. **Mentoría**: ofertas y el interactivo **"¿Dónde estás hoy?"**, que da una orientación y arma el WhatsApp.
11. Contacto: formulario a WhatsApp, botón **"Guardar contacto en mi teléfono"** (vCard), oficinas con mapa y enlaces a Casa Legal y a la Fundación.

También incluye un panel de accesibilidad (texto grande, contraste, menos movimiento y lectura en voz alta).

## Efectos de parallax y movimiento

- **Hero en capas:** la palabra "Legado" en contorno, columnas de luz y partículas doradas se mueven a velocidades distintas con el scroll y siguen al mouse (profundidad).
- **Cinta de principios** que acelera, se inclina y cambia de sentido según la velocidad del scroll.
- **Palabras gigantes en contorno** que se deslizan en horizontal detrás de "Excelencia & Legado" y del libro.
- **Horizonte paceño:** escena fijada con Illimani, laderas, ciudad y dos columnas clásicas que se abren; el sol dorado sube y aparece "Construir sobre suelo firme".
- **Tipografía cruzada:** tres líneas enormes (Audacia · Precisión…) que se cruzan en sentidos opuestos.
- **Secciones que crecen** desde una tarjeta redondeada hasta ocupar toda la pantalla (cifras, libro, mentoría).
- **Principios apilados:** cada tarjeta se queda fija y la anterior se aleja y oscurece.
- **Pie de página** que emerge desde abajo.

Todo se desactiva con "menos movimiento" (sistema o panel de accesibilidad). En móvil no hay secciones fijadas y los desplazamientos son más suaves.

Para crear nuevos efectos sin programar, usa atributos en cualquier elemento dentro de una sección con `use:fx`
(ver la lista al inicio de `src/lib/fx.ts`): `data-parallax`, `data-parallax-x`, `data-rotate`, `data-zoom`, `data-depth`, `data-mask`, `data-words`, etc.

## Qué editar

Casi todo está en **`src/lib/site.ts`**: textos, trayectoria, especialidades, libro, mentoría, oficinas, redes y WhatsApp.

## Pendiente (REEMPLAZAR / confirmar)

- [ ] **Retrato profesional.** El sitio actual no tiene una foto suya: las dos imágenes son el emblema "HQ". Copia una foto vertical a `static/` (ej. `static/hugo.jpg`) y pon `portrait: 'hugo.jpg'` en `site.ts`. Mientras tanto se ve un marco con el monograma.
- [ ] **Emblema.** Hoy se toma del sitio actual (ruta con "hash" que cambia si se vuelve a publicar). Copia la imagen a `static/` y cambia `emblem` en `site.ts`.
- [ ] **Licenciatura:** universidad y año.
- [ ] **Años de ejercicio** (la cifra aparece como "—").
- [ ] **Libro:** editorial, año y dónde conseguirlo.
- [ ] **Horario** de atención.
- [ ] **WhatsApp:** usé el del sitio actual (+591 78277770); el teléfono que figura es +591 79607574. Confirmar cuál va en cada lugar.
- [ ] **Textos de propuesta** (revisar que reflejen lo que él ofrece): eslogan, manifiesto, principios, mentoría (mentoría, conferencias, consejo estratégico) y las respuestas de "¿Dónde estás hoy?".

No se inventaron testimonios, clientes, casos ni cifras. El expediente de "Especialidades" lleva la nota *"Ilustración del enfoque de trabajo · no es un caso real"*.

## Notas técnicas

- Imports con `#lib/...` (SvelteKit 3 ya no usa `$lib`).
- Movimiento reducido: respeta `prefers-reduced-motion` y el panel de accesibilidad.
- En móvil: sin pines pesados, 3D atenuado y sin scroll horizontal.
- SEO: título y descripción, Open Graph (`static/og.png`, se regenera con `node scripts/og.mjs`), JSON-LD de Persona y Libro, `sitemap.xml` y `robots.txt`.
