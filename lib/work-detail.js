// Qué hizo Isabel en cada proyecto, por oficio. Sacado del historial y del código de cada uno (10 dic 2026).
// Cada línea: [oficio, español, inglés].

export const areas = {
  ux: { es: "UX", en: "UX", color: "#ffd93b" },
  ui: { es: "UI", en: "UI", color: "#a9ddf6" },
  brand: { es: "Marca", en: "Brand", color: "#ff8fb4" },
  web: { es: "Desarrollo", en: "Development", color: "#7fd0f5" },
  seo: { es: "SEO", en: "SEO", color: "#85ebba" },
  content: { es: "Contenido", en: "Content", color: "#c7b2fa" },
  research: { es: "Investigación", en: "Research", color: "#ffc48a" },
};

const P = "/proyectos";
const shot = (src, width, height) => ({ src: `${P}/${src}`, width, height });

export const details = {
  stl: {
    tint: "#ffe3cf",
    photos: [shot("stl/thumbnail.webp", 1440, 810), shot("stl/screen-mobile-home.webp", 560, 1212)],
    work: [
      ["ux", "Estructura de páginas, inscripción por WhatsApp, próxima clase en la hora de cada visitante, filtro de módulos y menú móvil.", "Page structure, WhatsApp sign-up, next class in each visitor's time, module filter and mobile menu."],
      ["ui", "Paleta, tipografías, carrusel de reseñas, vídeos en ventana ampliada y animaciones.", "Palette, typography, review carousel, pop-up videos and animations."],
      ["brand", "Logotipo del libro, favicon e imagen para compartir.", "Book logo, favicon and share image."],
      ["web", "Next.js, dominio, páginas legales, donaciones con PayPal y cabeceras de seguridad.", "Next.js, domain, legal pages, PayPal donations and security headers."],
      ["seo", "Títulos y descripciones, sitemap, URL canónicas y analítica con permiso.", "Titles and descriptions, sitemap, canonical URLs and consent-based analytics."],
    ],
  },
  artedecco: {
    tint: "#dfe6f0",
    photos: [shot("artedecco/portada.webp", 1440, 810), shot("artedecco/movil.webp", 520, 1040)],
    work: [
      ["ux", "Mapa de zonas, petición de presupuesto, contacto por WhatsApp, filtros de la galería y menú móvil accesible.", "Area map, quote request, WhatsApp contact, gallery filters and an accessible mobile menu."],
      ["ui", "Línea de tiempo del proceso, galería animada, carta de colores colgante y estados al pasar el ratón.", "Process timeline, animated gallery, hanging colour chart and hover states."],
      ["brand", "Cambio de marca: nombre, logotipo, iconos y redes.", "Rebrand: name, logo, icons and social profiles."],
      ["web", "Next.js, formulario, aviso de cookies y páginas legales.", "Next.js, form, cookie notice and legal pages."],
      ["seo", "Páginas por zona, datos estructurados y medición de contactos.", "Pages per area, structured data and contact tracking."],
    ],
  },
  chevere: {
    tint: "#f9d9e6",
    photos: [shot("chevere-cambur/tres-leches.webp", 1440, 960), shot("chevere-cambur/flan.webp", 960, 640), shot("chevere-cambur/cafetera.webp", 960, 640)],
    work: [
      ["brand", "Cartel y letrero del escaparate.", "Poster and shopfront sign."],
      ["content", "Fotografía del local y de los productos, y publicaciones para Instagram.", "Venue and product photography, and Instagram posts."],
    ],
    note: { es: ["Siguiente", "Carta y página web."], en: ["Next", "Menu and website."] },
  },
  iisaraw: {
    tint: "#fff2b8",
    photos: [shot("iisaraw/app.webp", 1440, 810)],
    work: [
      ["ux", "Del RAW a la copia en tres pasos: elegir estilo con vista previa, ver el antes, deshacer, aplicar a todas y guardar según el uso.", "From RAW to export in three steps: pick a style with preview, see the original, undo, apply to all and save by purpose."],
      ["ui", "Interfaz propia con miniaturas, flechas para pasar de foto, controles explicados e icono.", "Custom interface with thumbnails, arrows between photos, explained controls and icon."],
      ["web", "App de escritorio en Python con instalador y código abierto.", "Python desktop app with an installer and open source code."],
    ],
  },
  tentwright: {
    tint: "#f3ddd3",
    photos: [shot("tentwright/portada.webp", 1440, 810), shot("tentwright/movil.webp", 520, 1040)],
    work: [
      ["ux", "Secciones enlazadas, muestras para probar cada servicio, formulario de contacto y buscador de atajos.", "Linked sections, try-it samples for each service, contact form and command palette."],
      ["ui", "Dirección visual «plano de taller», tienda en 3D que se agarra, acreditaciones colgantes y carrusel de trabajos.", "“Workshop blueprint” art direction, a grabbable 3D tent, hanging badges and work carousel."],
      ["web", "Rediseño programado en Astro.", "Redesign built in Astro."],
    ],
  },
  oswaldo: {
    tint: "#dcefd6",
    photos: [shot("portfolio-oswaldo/portada.webp", 1440, 900), shot("portfolio-oswaldo/movil.webp", 520, 1040)],
    work: [
      ["ux", "Reorganización del contenido, selector de idioma, requisitos de instalación y arreglos para móvil, tableta y pantallas bajas.", "Content reorganisation, language switcher, install requirements and fixes for phone, tablet and short screens."],
      ["ui", "Tarjeta colgante que se arrastra, mapa de herramientas, modo claro y botones.", "Draggable hanging ID card, tool map, light mode and buttons."],
      ["brand", "Logotipo y favicon.", "Logo and favicon."],
      ["web", "HTML, CSS y JavaScript con GSAP, en seis idiomas.", "HTML, CSS and JavaScript with GSAP, in six languages."],
    ],
    note: { es: ["Publicación", "El rediseño todavía no está publicado."], en: ["Release", "The redesign is not live yet."] },
  },
  "seo-local": {
    work: [
      ["research", "Punto de partida: una cuenta de Instagram con una sola publicación.", "Starting point: an Instagram account with a single post."],
      ["brand", "Nueva identidad de contacto y canal de mensajería directo.", "New contact identity and a direct messaging channel."],
      ["seo", "Perfil optimizado en Google Business Profile.", "Optimised Google Business Profile."],
    ],
    note: { es: ["Resultado", "El negocio empezó a recibir llamadas."], en: ["Result", "The business started getting calls."] },
  },
  video: {
    work: [["content", "Montaje de un minuto con las actividades de un curso, adaptado a redes.", "One-minute edit of a course's activities, adapted for social media."]],
  },
  reel: {
    work: [
      ["content", "Montaje con fotografías de la nueva colección.", "Edit with photos of the new collection."],
      ["ux", "Código QR que lleva de la pieza a la web.", "QR code that takes viewers from the piece to the website."],
    ],
  },
  "estudio-mercado": {
    work: [["research", "Objetivo, público, mercado, vías de financiación y comparación de modelos de negocio, con alternativas.", "Goal, audience, market, funding and a comparison of business models, with alternatives."]],
  },
};

// Herramientas de cada proyecto que constan en su código, su historial o sus fotos.
export const toolsByProject = {
  stl: ["Next.js", "React", "JavaScript", "Tailwind CSS", "shadcn/ui", "GSAP", "Motion", "Google Analytics", "PayPal", "Vercel"],
  artedecco: ["Next.js", "React", "JavaScript", "Tailwind CSS", "shadcn/ui", "GSAP", "Motion", "Google Analytics"],
  chevere: ["Cámara Canon", "Canon camera"],
  iisaraw: ["Python"],
  tentwright: ["Astro"],
  oswaldo: ["JavaScript", "GSAP"],
  "seo-local": ["Google Business Profile"],
};
