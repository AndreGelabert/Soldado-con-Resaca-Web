# Soldado con Resaca — Sitio Web Oficial

Landing page estática de **Soldado con Resaca**, emprendimiento de diseño gráfico, indumentaria personalizada, grabado láser, ploteos y merchandising en Montecarlo, Misiones (Argentina), con envíos a todo el país.

- **Sitio en producción:** https://soldadoconresaca.com.ar/

---

## Inicio rápido

Requiere [Node.js](https://nodejs.org/) para compilar los estilos de Tailwind CSS.

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Compilar CSS en modo observación durante el desarrollo:
   ```bash
   npm run watch:css
   ```
3. Abrir `index.html` en el navegador (o con un servidor local como Live Server).
4. Generar el CSS minificado antes de publicar:
   ```bash
   npm run build:css
   ```

---

## Características principales

- **Catálogo interactivo (16 categorías):** remeras, vasos y termos grabados, tablas de picar, ploteos, calcos DTF UV, termolitos, termolares, lonas publicitarias, gorras trucker, etiquetas autoadhesivas, corpóreas, cuadros, tarjetas e impresiones, carteles y fly banners.
- **Pedidos directos por WhatsApp:** accesos directos en el hero, en cada tarjeta de producto y en la sección de contacto.
- **Carruseles por producto:** cambio automático de imágenes, indicadores interactivos y soporte táctil (*swipe*).
- **Catálogo expandible con navegación inteligente:** al elegir un producto oculto desde el menú, el catálogo se expande automáticamente y hace scroll suave hasta la tarjeta.
- **Tema oscuro y claro:** modo oscuro por defecto con preferencia guardada en `localStorage`.
- **Animaciones accesibles:** revelación al hacer scroll con `IntersectionObserver` y soporte para `prefers-reduced-motion`.
- **Reseñas y ubicación:** carrusel de testimonios renderizado desde `main.js`, horarios de atención y mapa embebido de Google Maps.
- **SEO y analítica:** metadatos Open Graph y Twitter Cards, datos estructurados `LocalBusiness` (JSON-LD), `robots.txt`, `sitemap.xml` y Google Analytics (`gtag.js`).

---

## Stack técnico

| Capa | Tecnología |
| --- | --- |
| Estructura | HTML5 |
| Estilos | Tailwind CSS v3.4 (`@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/container-queries`) |
| Interactividad | JavaScript vanilla (`main.js`) |
| Tipografía e íconos | Google Fonts (`Staatliches`, `Inter`) y Material Icons |
| Alojamiento | GitHub Pages con dominio personalizado (`CNAME`) |

---

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run build:css` | Compila y minifica `src/input.css` en `dist/output.css`. |
| `npm run watch:css` | Recompila `dist/output.css` automáticamente al detectar cambios. |

---

## Estructura del proyecto

```text
.
├── index.html          # Estructura de la página, SEO y animaciones CSS
├── main.js             # Tema, menú móvil, carruseles, catálogo, reseñas y scroll reveal
├── src/
│   └── input.css       # Archivo de entrada de Tailwind CSS
├── dist/
│   └── output.css      # Hoja de estilos compilada para producción
├── Resources/          # Imágenes (.webp), favicons y site.webmanifest
├── tailwind.config.js  # Colores de marca, fuentes y plugins de Tailwind
├── package.json        # Dependencias y scripts de compilación
├── CNAME               # Dominio personalizado para GitHub Pages
├── robots.txt          # Directivas para motores de búsqueda
└── sitemap.xml         # Mapa del sitio
```

---

## Despliegue (GitHub Pages)

El sitio se publica directamente como contenido estático desde la rama principal:

1. Si se modificaron estilos o clases de Tailwind, ejecutar `npm run build:css` y confirmar `dist/output.css`.
2. Subir los cambios a la rama configurada en **Settings → Pages**.
3. Confirmar que el dominio personalizado (`soldadoconresaca.com.ar`) y **Enforce HTTPS** estén activos.

---

## Contacto

- **Ubicación:** Calle Dr. Walter 20, Montecarlo, Misiones, Argentina
- **WhatsApp / Teléfono:** +54 3751 44-4350
- **Email:** soldadoconresaca@gmail.com
- **Instagram:** [@soldadoconresaca](https://www.instagram.com/soldadoconresaca/)
