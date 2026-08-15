# Portafolio — Enrique Farreras

Portafolio personal construido con **Next.js 15 (App Router)**, **Tailwind CSS** y **JavaScript**.
Diseño tipo dashboard con hero en *bento grid*, tema oscuro/claro, formulario de contacto
funcional vía EmailJS y optimización SEO completa.

---

## Arrancar el proyecto

```bash
npm install
cp .env.local.example .env.local   # y rellena tus claves de EmailJS
npm run dev                        # http://localhost:3000
```

Otros comandos:

```bash
npm run build   # build de producción
npm start       # servir el build
npm run lint    # ESLint
```

---

## Conectar el formulario de contacto (EmailJS)

El formulario ya está construido, validado y con estados de envío. Solo falta
enchufarlo a tu cuenta:

1. Crea una cuenta gratis en [emailjs.com](https://www.emailjs.com/).
2. **Email Services** → conecta tu Gmail → copia el **Service ID**.
3. **Email Templates** → crea una plantilla → copia el **Template ID**.
   En el cuerpo de la plantilla usa estas variables, que son las que envía el código
   (ver `components/ContactForm.jsx`):

   ```
   Nombre:  {{from_name}}
   Email:   {{from_email}}
   Asunto:  {{subject}}
   Mensaje: {{message}}
   ```

   Configura el campo *Reply-To* de la plantilla como `{{from_email}}` para poder
   responder directamente desde tu bandeja.
4. **Account → General** → copia la **Public Key**.
5. Pega los tres valores en `.env.local`:

   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
   ```

6. **Importante para seguridad**: en EmailJS ve a *Account → Security → Allowed origins*
   y añade solo tu dominio. La public key es visible en el navegador (es así por diseño
   en EmailJS), y restringir los orígenes evita que alguien la use desde otro sitio.

Si las variables no están configuradas, el formulario no se rompe: valida igual y
muestra un mensaje invitando a escribir directamente al email.

---

## Personalizar el contenido

Todo el contenido vive en `/data` — **no hace falta tocar los componentes** para
actualizar el portafolio:

| Archivo | Qué controla |
|---|---|
| `data/site.js` | Nombre, roles del efecto de tipeo, tagline, email, redes, ubicación, métricas del hero, stack |
| `data/experience.js` | Experiencia laboral, educación y certificaciones |
| `data/projects.js` | Proyectos (título, descripción, stack, imagen, links de demo/repo) |
| `data/skills.js` | Grupos de skills y sus chips |

Para añadir un proyecto: agrega un objeto a `data/projects.js` y coloca su captura en
`public/projects/`. La grilla se genera sola con `.map()`.

> ⚠️ Antes de desplegar, cambia `url` en `data/site.js` a tu dominio real. Ese valor
> alimenta las URLs canónicas, el sitemap y las Open Graph tags.

---

## SEO

Ya viene resuelto:

- **Metadata completa** en `app/layout.jsx`: title template, description, keywords, canonical, Open Graph y Twitter Card.
- **Imagen Open Graph dinámica** (`app/opengraph-image.jsx`) generada en build con `next/og` — se actualiza sola cuando cambias `data/site.js`, no hay que mantener un PNG a mano.
- **JSON-LD `Person`** (schema.org) con tu rol, empresa, educación y perfiles sociales.
- **`sitemap.xml`** y **`robots.txt`** generados por código (`app/sitemap.js`, `app/robots.js`).
- HTML semántico, un solo `<h1>`, `alt` descriptivo en todas las imágenes, y skip-link para teclado.
- Imágenes servidas con `next/image` (AVIF/WebP automáticos, lazy loading, sin layout shift).

---

## Accesibilidad y rendimiento

- Página estática por completo (`○ Static` en el build) — ~117 kB de First Load JS.
- Fuentes self-hosted con `next/font` (sin request a Google en runtime, sin FOUT).
- `prefers-reduced-motion` respetado en todas las animaciones (scroll reveal, contadores, tipeo).
- Navegación por teclado con foco visible, `aria-label` en todos los botones de icono,
  estados de formulario anunciados con `aria-live`.
- Tema oscuro por defecto, con toggle persistido en `localStorage` y sin flash al cargar
  (`components/ThemeScript.jsx`).
- Honeypot antispam en el formulario.

---

## Estructura

```
app/
  layout.jsx           metadata, fuentes, JSON-LD
  page.jsx             composición de secciones
  globals.css          design tokens (dark/light) + clases base
  opengraph-image.jsx  imagen social generada
  sitemap.js / robots.js
components/            Nav, BentoHero, About, Experience, Skills,
                       Projects, Contact, ContactForm, Footer, + utilidades
data/                  contenido editable
lib/fonts.js           configuración de fuentes
public/projects/       capturas de los proyectos
```

---

## Deploy (Netlify)

El proyecto ya trae `netlify.toml` y `@netlify/plugin-nextjs`, así que el sitio
existente (`ef-dev.netlify.app`) solo necesita un cambio de configuración:

1. Haz push del código a GitHub.
2. En Netlify → tu sitio → **Site configuration → Build & deploy → Build settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

   (Si Netlify lee el `netlify.toml`, estos valores se aplican solos — verifica que
   coincidan y no queden los de la versión estática anterior, que apuntaban a la raíz.)
3. En **Site configuration → Environment variables** añade las tres claves de EmailJS:
   `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` y
   `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
4. **Trigger deploy → Clear cache and deploy site** (importante la primera vez: el caché
   del build estático anterior puede ensuciar el nuevo).

> Netlify instala el Next.js Runtime automáticamente al detectar el plugin. Si el deploy
> falla con un error de runtime, revisa que `NODE_VERSION` sea 20 o superior (ya viene
> fijado en `netlify.toml`).

Si más adelante quieres moverte a **Vercel**: importa el repo en
[vercel.com/new](https://vercel.com/new), añade las mismas tres variables de entorno y
listo — detecta Next.js sin configuración.

---

## Notas

- Las capturas de los proyectos en `public/projects/` fueron tomadas de las demos en vivo.
  Si actualizas alguno de esos sitios, reemplaza la imagen correspondiente.
- El CV en `public/enrique-farreras-resume.pdf` es el que alimenta los botones de
  "Resume" / "Download resume".
