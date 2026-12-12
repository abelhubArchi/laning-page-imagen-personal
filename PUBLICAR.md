# Cómo publicar las webs (GitHub + Vercel)

| Carpeta | Repositorio en GitHub | Ruta en el dominio |
|---|---|---|
| `fundacioncasalegal` (con el curso dentro, en `curso-derecho-propietario/`) | `abelhubArchi/fundacion-casa-legal` | `/fundacion/` y `/fundacion/derecho-propietario/` |
| `hugosantosquelca` | `abelhubArchi/laning-page-imagen-personal` | `/hugosantosquelca/` |

Cada carpeta tiene su `vercel.json`. Vercel no necesita configuración extra: ya sabe qué instalar, qué comando ejecutar (`npm run build:vercel`) y que el resultado queda en `dist/`.

## Guardar y publicar cambios

```bash
git add -A && git commit -m "Describe el cambio" && git push
```

Cuando el proyecto esté conectado a Vercel, cada `push` se publica solo.

## Conectar con Vercel (una vez por repositorio)

1. Entra a https://vercel.com/new y conecta tu cuenta de GitHub.
2. Importa `fundacion-casa-legal`, deja todo como viene y pulsa **Deploy**. Haz lo mismo con `laning-page-imagen-personal`.
3. Revisa que funcionen estas direcciones:
   - `https://<proyecto>.vercel.app/fundacion/`
   - `https://<proyecto>.vercel.app/fundacion/derecho-propietario/`
   - `https://<proyecto-hugo>.vercel.app/hugosantosquelca/`

## Dominio casalegalbolivia.com

Las webs están hechas para vivir en las subcarpetas `/fundacion` y `/hugosantosquelca` del dominio. Hay dos formas de conectarlas:

- **Si la web principal del dominio está en otro hosting:** ese hosting debe hacer un *proxy* o *rewrite* de `/fundacion/*` hacia el proyecto `fundacion-casa-legal` de Vercel, y de `/hugosantosquelca/*` hacia el proyecto de Hugo.
- **Si todo el dominio pasa a Vercel:** en el proyecto `fundacion-casa-legal` ve a *Settings → Domains* y agrega el dominio. Luego, en su `vercel.json`, agrega un *rewrite* de `/hugosantosquelca/:path*` hacia el proyecto de Hugo.

**Para usar un subdominio propio** (por ejemplo `fundacion.casalegalbolivia.com`): en Vercel ve a *Settings → Environment Variables*, crea la variable `BASE_PATH` y déjala vacía. Además, quita el `redirect` de `vercel.json`.

## Antes de lanzar

Busca los datos que faltan completar:

```bash
grep -rn "REEMPLAZAR" src curso-derecho-propietario/src
```

En el curso, el pago está en modo de prueba (`paymentMode: 'demo'`). Cámbialo antes de publicar para cobrar de verdad.
