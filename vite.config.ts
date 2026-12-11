import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * BASE_PATH: carpeta donde vivirá el sitio dentro del dominio.
 * Por defecto "/hugosantosquelca" (https://www.casalegalbolivia.com/hugosantosquelca).
 * Si lo publicas en un subdominio propio (ej. hugosantos.casalegalbolivia.com),
 * construye con:  BASE_PATH="" npm run build
 */
const base = (process.env.BASE_PATH ?? '/hugosantosquelca') as '' | `/${string}`;

export default defineConfig({
	define: { 'import.meta.env.BASE_PATH_PUBLIC': JSON.stringify(base) },
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
			paths: { base, relative: false },
			prerender: { entries: ['*'], handleHttpError: 'warn' }
		})
	]
});
