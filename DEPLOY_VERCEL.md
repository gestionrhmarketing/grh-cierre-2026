# Despliegue temporal en Vercel — Gestión RH | Cierre anual 2026

Esta presentación es estática (HTML + CSS + JS modular), sin fuentes externas, sin audio y sin llamadas a APIs. Está pensada como publicación temporal de solo lectura para proyectar en la fiesta de fin de año de Grupo DASS.

---

## 1. Desplegar en Vercel (cuando apruebes publicar)

### Opción A — Vercel CLI (recomendado para despliegues temporales)
```bash
cd /Users/gerogarcia/.gemini/antigravity/scratch/cierre-anual-2026
npx vercel login
npx vercel          # crea un despliegue de vista previa (Preview)
npx vercel --prod   # publica en producción solo cuando estés listo
```

### Opción B — Repositorio privado en Git
1. Crea un repositorio **privado** (no incluyas nunca archivos `.docx`; `.gitignore` ya los bloquea).
2. Importa el repositorio en Vercel con **Framework Preset: Other** y **Build Command: (vacío)**, **Output Directory: `.`**.

---

## 2. Proteger el acceso antes de la fiesta

El archivo `vercel.json` y `robots.txt` ya envían `X-Robots-Tag: noindex, nofollow, noarchive` para evitar indexación en buscadores, pero **eso no bloquea el acceso directo por URL**. Antes de compartir el enlace o probarlo en el salón:

1. **Vercel Deployment Protection (recomendado en Pro/Enterprise):**
   - En el proyecto de Vercel ve a **Settings → Deployment Protection**.
   - Activa **Password Protection** (contraseña temporal para el evento) o **Vercel Authentication** (solo miembros autenticados de tu equipo).
   - Comparte la contraseña únicamente con quien operará el proyector.
2. **Si usas plan Hobby (sin Password Protection en producción):**
   - Mantén el proyecto sin dominio público permanente y usa una URL de Preview con **Vercel Authentication** activado, o abre la presentación **en local** desde la laptop conectada al proyector:
     ```bash
     cd /Users/gerogarcia/.gemini/antigravity/scratch/cierre-anual-2026
     python3 -m http.server 8080
     ```
     (Funciona 100% sin internet, ideal si falla el Wi-Fi del salón).

---

## 3. Retirar la página y su redirección temporal después de la fiesta

Una vez concluido el evento:

1. **Eliminar el despliegue o proyecto en Vercel:**
   - Desde CLI:
     ```bash
     npx vercel rm <nombre-del-proyecto-o-deployment>
     ```
   - O desde el panel de Vercel: **Settings → General → Delete Project**.
2. **Retirar el dominio o redirección temporal:**
   - Si agregaste un subdominio temporal (p. ej. `cierre2026.tudominio.com`), elimínalo en **Settings → Domains** y borra el registro `CNAME` / `A` en tu proveedor de DNS.
   - Si configuraste una redirección temporal desde el sitio principal (p. ej. `/cierre-2026` en `vercel.json`, Cloudflare o WordPress), elimina esa regla de redirección y limpia la caché del CDN/navegador para confirmar que devuelva `404`.
3. **Verificación posterior:**
   - Abre la URL anterior en una ventana de incógnito y confirma que ya no carga la presentación ni redirige.

---

## 4. Reutilización futura para EHS (sin mezclar marcas ni datos)

- La animación vive en `js/scroll-engine.js` y `js/frame-morph.js`.
- La paleta de Gestión RH vive aislada en `styles/theme-gestion-rh.css` (existe una plantilla en `styles/theme-ehs.template.css` que **no** se carga en Gestión RH).
- Los datos aprobados de Gestión RH viven aislados en `data/gestion-rh-2026.js`.
- Para EHS, crea una página/proyecto independiente con su propio `data/ehs-2026.js` y su hoja `styles/theme-ehs.css` sin importar ni mezclar archivos de Gestión RH.
