/**
 * Build para Vercel (y para cualquier hosting estático).
 *   npm run build:vercel
 * Compila con la carpeta base del sitio y deja el resultado en dist/<base>/,
 * así Vercel lo sirve en la misma ruta que tendrá en el dominio.
 * Para publicarlo en la raíz de un subdominio: BASE_PATH="" npm run build:vercel
 */
import { execSync } from 'node:child_process';
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const base = process.env.BASE_PATH ?? '/hugosantosquelca';
execSync('npx vite build', { stdio: 'inherit', env: { ...process.env, BASE_PATH: base } });

const dist = resolve('dist');
const target = resolve(dist, base.replace(/^\//, ''));
rmSync(dist, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(resolve('build'), target, { recursive: true });
// robots.txt solo funciona en la raíz del dominio
if (base && existsSync(resolve(target, 'robots.txt'))) cpSync(resolve(target, 'robots.txt'), resolve(dist, 'robots.txt'));
console.log(`\n✓ dist/ listo · el sitio queda en ${base || '/'}/`);
