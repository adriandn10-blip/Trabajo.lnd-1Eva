# GameHub — Tienda de Juegos

Plataforma web estática y responsiva para explorar un catálogo de videojuegos, visualizar ofertas y contactar con la tienda. Construida con HTML, CSS y JavaScript puro (sin frameworks) y pensada para ser simple de ejecutar y fácil de personalizar.

- Demo local: abre el archivo `index.html` en tu navegador.
- Público objetivo: práctica educativa, portafolio y base para un e-commerce ligero de videojuegos.

## Características

- Diseño moderno con gradientes, tipografía legible y efectos sutiles.
- Cabecera fija con navegación responsive y menú hamburguesa en móviles.
- Sección hero con llamada a la acción.
- Catálogo de juegos en grilla responsive (desktop/tablet/móvil).
- Modal para ampliar la imagen al hacer clic en una portada.
- Sección de ofertas destacadas.
- Formulario de contacto con validación en el cliente y notificación.
- Breakpoints optimizados para 900px y 600px.
- Código simple, sin dependencias externas.

## Estructura del proyecto

- `index.html`: Página principal con las secciones:
  - `header` y navegación (`#acerca`, `#juegos`, `#ofertas`, `#contacto`)
  - `hero` con título, subtítulo y botón
  - `section#acerca`: descripción de GameHub
  - `section#juegos`: grilla de tarjetas con imagen, título y precio
  - `section#ofertas`: tarjetas con promociones
  - `section#contacto`: formulario simple de contacto
  - `footer` y `div#modal` (visor de imágenes)
- `styles.css`: Estilos globales, layout, componentes y media queries.
  - Globales, header, hero, sections, grillas (juegos y ofertas), formulario, footer y modal.
  - Media queries a 900px y 600px para adaptar columnas, tipografías y navegación.
- `script.js`: Interactividad con JavaScript vanilla.
  - Alterna el menú móvil (`#menu-toggle` ↔ `#nav.open`).
  - Abre/cierra el modal de imágenes (click en `.game-img`, cierre en overlay o icono).
  - Valida y gestiona el envío del formulario (muestra un `alert` y resetea).
- `readme.md`: Este documento.

## Requisitos

- Navegador moderno (Chrome, Edge, Firefox, Safari).
- No requiere servidor ni instalación de dependencias.

## Cómo ejecutar

Opción 1 (la más simple):
- Haz doble clic sobre `index.html` o ábrelo desde tu navegador preferido.

Opción 2 (servidor local opcional, recomendado para desarrollo):
- VS Code con extensión Live Server, o
- Python 3: iniciar un servidor HTTP simple y navegar a `http://localhost:8000/`.
- Cualquier servidor estático (Netlify/Vercel CLI, http-server, etc.).

## Personalización rápida

1) Marca y textos
- Cambia el título en `<title>` dentro de `index.html`.
- Edita el logo visible en `.logo` (cabecera) y los textos de cada sección.
- Modifica títulos, descripciones y CTA en la sección hero.

2) Catálogo de juegos
- En `index.html`, dentro de `#juegos`, agrega/quita tarjetas `.game-card`.
- Actualiza `src`, `alt`, nombre (`.game-title`) y precio (`.game-price`).
- Para rendimiento, usa imágenes optimizadas y de dimensiones similares.

3) Paleta de colores y estilos
- En `styles.css`, ajusta gradientes y colores:
  - Cabecera: `.header` (background).
  - Botones: `.hero-button`, `.deal-button`.
  - Secciones: `.section-about`, `.section-deals`, fondo general.
- Ajusta sombras, radios y transiciones según tu identidad visual.

4) Responsividad y columnas
- Modifica las grillas en `.games-grid` y `.deals-content`.
- Ajusta los `grid-template-columns` y puntos de corte a tus necesidades (900px/600px).

5) Formulario de contacto
- Actualmente muestra un `alert` y resetea el formulario.
- Para enviar correos reales:
  - Integra un backend (Node, Python, etc.) o un servicio (Formspree, Getform).
  - Valida email en el servidor y protege contra spam/bots.

6) SEO y metadatos (opcional)
- Agrega `<meta name="description" ...>` y etiquetas Open Graph/Twitter.
- Añade un `favicon` y `manifest` si buscas PWA o experiencia instalable.

## Buenas prácticas y mejoras sugeridas

Accesibilidad (a11y)
- Asegúrate de que cada imagen tenga `alt` descriptivo (ya incluido en tarjetas).
- Añade foco visible para elementos interactivos y prueba navegación con teclado.
- Para el modal, considera cerrar con tecla Escape y atrapar el foco dentro del modal.
- Usa roles/aria cuando aplique (por ejemplo, `role="dialog"` para el modal).

Rendimiento
- Optimiza y comprime las imágenes (WebP/AVIF si es posible).
- Añade `loading="lazy"` a imágenes que no estén en el viewport inicial.
- Minifica/combina CSS y JS en producción.
- Usa un CDN para imágenes estáticas si esperas alto tráfico.

Calidad de código
- Mantén consistencia de clases y convenciones de nombres.
- Si escalas el proyecto, considera dividir estilos por componentes y adoptar variables CSS.

Seguridad
- El formulario actual no persiste datos ni se conecta a un backend.
- Si implementas backend, valida inputs y protege endpoints (CSRF, rate limiting, etc.).

## Despliegue

- GitHub Pages:
  - Sube el repositorio y habilita Pages en la branch principal o en `/docs`.
  - Asegúrate de que `index.html` esté en la raíz publicada.
- Netlify:
  - Conecta el repo o arrastra la carpeta al panel de Netlify Drop.
  - Build command: ninguno. Publish directory: raíz del proyecto.
- Vercel:
  - Importa el repo y despliega como proyecto estático.
  - Output directory: raíz del proyecto.

## Solución de problemas

- No carga el CSS o JS:
  - Verifica las rutas `href="styles.css"` y `src="script.js"` en `index.html`.
- El menú móvil no se abre:
  - Confirma que el botón tenga `id="menu-toggle"` y el nav `id="nav"`.
  - Revisa la consola por errores de JavaScript.
- El modal no cierra:
  - Asegúrate de que exista `.modal-close` y el listener en `script.js`.
- Imágenes no visibles:
  - Comprueba que las URLs sean válidas y accesibles por HTTPS.

## Créditos

- Autor: Nombre del Estudiante (sustituye por tu nombre).
- Inspiración de diseño:
  - https://dribbble.com/tags/web
  - https://dribbble.com/shots/25511383-Game-Dashboard-Design
- Imágenes de ejemplo (portadas) enlazadas desde IGDB. Revisa las licencias de uso antes de publicar en producción.

## Licencia

Este proyecto se proporciona con fines educativos y como base de partida. Si planeas publicarlo, añade un archivo `LICENSE` con la licencia de tu preferencia (por ejemplo, MIT).

## Roadmap (ideas)

- Búsqueda y filtrado de juegos por género/precio.
- Paginación o carga perezosa del catálogo.
- Carrito de compras y checkout (integrar API/SDK de pagos).
- Autenticación y perfiles de usuario.
- Integración con una API de videojuegos (por ejemplo, IGDB) para datos en vivo.

---
Hecho con HTML, CSS y JavaScript. Disfruta construyendo sobre GameHub.