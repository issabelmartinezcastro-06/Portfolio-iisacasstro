export const locales = ["es", "en"];
export const defaultLocale = "es";

export function isLocale(value) {
  return locales.includes(value);
}

const dictionaries = {
  es: {
    meta: {
      title: "Isabel Martínez Castro | Marca, contenido, SEO y web",
      description:
        "Marca, contenido, SEO y desarrollo web para negocios pequeños y fundaciones. Portfolio de Isabel Martínez Castro.",
    },
    nav: {
      home: "Inicio",
      work: "Trabajo",
      about: "Sobre mí",
      studio: "Estudio",
      contact: "Contacto",
      language: "Idioma",
    },
    hero: {
      eyebrow: "Marca · Contenido · SEO · Web",
      title: "Hola, soy Isabel. Doy color a las marcas pequeñas.",
      subtitle: "Marca, contenido, SEO y desarrollo web para negocios y fundaciones.",
      shop: {
        sign: "Tu negocio",
        label: "Dibujo de un local sin color que se va pintando",
        hint: "Pasa el ratón o el dedo para darle color, o elige un bote.",
        pots: [
          { key: "brand", label: "Marca", text: "Logotipo, paleta, tipografía y tono: el rótulo y el toldo." },
          { key: "content", label: "Contenido", text: "Vídeo, fotos y redes: lo que se ve en el escaparate." },
          { key: "seo", label: "SEO", text: "Que te encuentren en Google cuando buscan en tu zona." },
          { key: "web", label: "Web", text: "Webs a medida con Next.js y React." },
        ],
      },
    },
    about: {
      title: "Sobre mí",
      rolesTitle: "Lo que hago",
      proof: "Se ve en",
      roles: [
        {
          key: "brand",
          name: "Brand & Digital Presence Specialist",
          does: [
            "Identidad: nombre, logotipo, paleta, tipografía y cambios de marca",
            "Presencia local: Google Business Profile y SEO",
            "Puesta en marcha: dominio, páginas legales, donaciones y analítica con permiso",
            "Estudio de público, mercado y modelos de negocio"
          ],
          proof: [
            "artedecco",
            "stl",
            "chevere",
            "seo-local",
            "estudio-mercado"
          ]
        },
        {
          key: "ux",
          name: "Diseñadora UX/UI",
          does: [
            "Estructura y navegación de webs y apps",
            "Recorridos: inscripción, presupuesto, contacto y guardado",
            "Diseño para móvil y accesibilidad: foco, teclado y jerarquía de títulos",
            "Interfaces, componentes, microinteracciones y rediseños"
          ],
          proof: [
            "stl",
            "artedecco",
            "iisaraw",
            "tentwright",
            "oswaldo"
          ]
        },
        {
          key: "web",
          name: "Desarrolladora front-end",
          does: [
            "Webs a medida con Next.js, React y Tailwind CSS",
            "Animación con GSAP y Motion",
            "Una app de escritorio en Python"
          ],
          proof: [
            "stl",
            "artedecco",
            "oswaldo",
            "iisaraw"
          ]
        },
        {
          key: "content",
          name: "Creadora de contenido",
          does: [
            "Fotografía de producto y del local",
            "Vídeo y reels para redes",
            "Publicaciones y textos para Instagram"
          ],
          proof: [
            "chevere",
            "video",
            "reel"
          ]
        }
      ],
      bio: [
        "Trabajo con negocios pequeños y fundaciones en web, SEO local, marca y contenido. He llevado una fundación de cero a existir en internet, he renovado la marca y la web de un negocio de pintura y he creado IisaRAW, mi app para revelar fotos.",
        "He trabajado cara al público y he estudiado Trabajo Social: parto de las necesidades del cliente y hago seguimiento hasta cerrar el trabajo."
      ],
      methodTitle: "Cómo trabajo",
      methodHint: "Arrastra el punto amarillo o toca un paso.",
      method: [
        {
          title: "Análisis",
          text: "Parto del problema del cliente antes de definir la solución."
        },
        {
          title: "Propuesta",
          text: "Propongo iniciativas concretas y priorizadas."
        },
        {
          title: "Ejecución",
          text: "Entrego en plazo."
        },
        {
          title: "Seguimiento",
          text: "Verifico que lo entregado funciona y reviso el resultado."
        }
      ],
      techTitle: "Herramientas",
      tech: [
        {
          label: "Desarrollo",
          items: [
            "Next.js",
            "React",
            "JavaScript",
            "Tailwind CSS",
            "shadcn/ui",
            "GSAP",
            "Motion",
            "Astro",
            "Python"
          ]
        },
        {
          label: "Diseño y contenido",
          items: [
            "Canva",
            "CapCut",
            "Cámara Canon"
          ]
        },
        {
          label: "Presencia y operación",
          items: [
            "Google Business Profile",
            "Google Analytics",
            "Google Workspace",
            "PayPal"
          ]
        },
        {
          label: "Dominio y alojamiento",
          items: [
            "Spaceship",
            "Vercel"
          ]
        }
      ]
    },
    work: {
      title: "Trabajo",
      description:
        "Proyectos y métodos de trabajo: webs, marca, fotografía, una app de fotos, posicionamiento local, vídeo y estudio de mercado.",
      view: "Ver el caso de estudio",
      hint: "Cada proyecto, con sus fotos y lo que hice en él. Las fotos se pueden agarrar y mover.",
      photoHint: "foto que se puede mover con el ratón o las flechas",
      also: "Además",
      filters: { all: "Todo", web: "Web", brand: "Marca", app: "Apps", seo: "SEO", video: "Vídeo", study: "Estudios" },
      items: [
        {
          slug: "stl",
          title: "STL",
          category: "web",
          kicker: "web y puesta en marcha",
          tags: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "GSAP", "Motion"],
          summary:
            "Identidad, web y puesta en marcha digital de la Fundación Seminario Teológico Libre: dominio, páginas legales, donaciones con PayPal y SEO.",
          points: [{ label: "Rol", text: "Marca, web y puesta en marcha." }],
        },
        {
          slug: "artedecco",
          title: "Artedecco",
          category: "web",
          kicker: "marca y web",
          tags: [
            "Next.js",
            "React",
            "Tailwind CSS",
            "shadcn/ui",
            "GSAP",
            "Motion"
          ],
          summary: "Logotipo, web y redes para un negocio de pintura, decoración y acabados de El Ejido (Almería).",
          points: [
            {
              label: "La web",
              text: "Galería de trabajos, mapa de zonas y petición de presupuesto, pensada para el SEO local."
            }
          ],
          thumbnail: {
            src: "/proyectos/artedecco/portada.webp",
            width: 1440,
            height: 810,
            alt: "Portada de la web de Artedecco"
          },
          links: [
            {
              label: "Ver la web",
              href: "https://artedecco.com",
              external: true
            }
          ]
        },
        {
          slug: "chevere",
          title: "Chévere Cambur",
          category: "brand",
          kicker: "marca y fotografía",
          tags: [
            "Fotografía de producto",
            "Diseño gráfico",
            "Redes sociales"
          ],
          summary: "Presencia digital para una cafetería venezolana recién abierta, que irá creciendo con el negocio.",
          points: [
            {
              label: "Hecho",
              text: "Fotos del local y de los productos, cartel, letrero del escaparate y publicaciones para Instagram."
            },
            {
              label: "Siguiente",
              text: "Carta y página web."
            }
          ],
          thumbnail: {
            src: "/proyectos/chevere-cambur/tres-leches.webp",
            width: 1440,
            height: 960,
            alt: "Tres leches con arequipe sobre fondo rosa"
          }
        },
        {
          slug: "iisaraw",
          title: "IisaRAW",
          category: "app",
          kicker: "app de escritorio",
          tags: [
            "Python",
            "Tkinter",
            "rawpy",
            "NumPy",
            "Pillow"
          ],
          summary: "App gratuita para Windows que revela fotos RAW de Canon, Nikon y Sony a partir del color y el brillo que guarda la cámara.",
          points: [
            {
              label: "Qué hace",
              text: "Seis estilos con vista previa, ajustes a mano, aplicar a todas y exportar sin tocar los originales."
            },
            {
              label: "Probada",
              text: "Canon CR2 en uso real; CR3, Nikon y Sony con fotos de muestra."
            }
          ],
          thumbnail: {
            src: "/proyectos/iisaraw/app.webp",
            width: 1440,
            height: 810,
            alt: "Ventana de IisaRAW con una foto y sus seis estilos"
          },
          links: [
            {
              label: "Descargar",
              href: "https://github.com/issabelmartinezcastro-06/IisaRAW/releases/latest",
              external: true
            },
            {
              label: "Ver el código",
              href: "https://github.com/issabelmartinezcastro-06/IisaRAW",
              external: true
            }
          ]
        },
        {
          slug: "tentwright",
          title: "Tentwright",
          category: "web",
          kicker: "estudio · cofundadora",
          tags: [
            "Astro",
            "CSS",
            "JavaScript"
          ],
          summary: "Estudio de marca, web y software a medida del que soy cofundadora, con su web como pieza central.",
          points: [
            {
              label: "La idea",
              text: "Una tienda de campaña en 3D que se puede agarrar abre y cierra la página, y un hilo une las secciones."
            }
          ],
          thumbnail: {
            src: "/proyectos/tentwright/portada.webp",
            width: 1440,
            height: 810,
            alt: "Portada del rediseño de Tentwright con una tienda en 3D"
          },
          links: [{ label: "Ver la web", href: "https://tentwright.com", external: true }],
        },
        {
          slug: "oswaldo",
          title: "Portfolio de Oswaldo León",
          category: "web",
          kicker: "rediseño web",
          tags: [
            "HTML",
            "CSS",
            "JavaScript"
          ],
          summary: "Rediseño del portfolio de un desarrollador de backend, web y apps.",
          points: [
            {
              label: "La idea",
              text: "Una tarjeta de identificación que cuelga y se arrastra, paleta de comandos y la web en seis idiomas."
            },
            {
              label: "Publicación",
              text: "El rediseño todavía no está publicado."
            }
          ],
          thumbnail: {
            src: "/proyectos/portfolio-oswaldo/portada.webp",
            width: 1440,
            height: 900,
            alt: "Portada del rediseño con la tarjeta colgante"
          }
        },
        {
          slug: "seo-local",
          title: "Posicionamiento local de un negocio de servicios",
          category: "seo",
          kicker: "seo local",
          tags: ["Google Business Profile", "SEO local"],
          summary: "Un negocio sin presencia digital pasa a aparecer en las búsquedas de su zona.",
          points: [
            { label: "Punto de partida", text: "Una cuenta de Instagram con una sola publicación." },
            {
              label: "Métodos",
              text: "Nueva identidad de contacto, perfil optimizado en Google Business Profile y canal de mensajería directo.",
            },
            { label: "Resultado", text: "El negocio empezó a recibir llamadas." },
          ],
        },
        {
          slug: "video",
          title: "Vídeo promocional para Instagram",
          category: "video",
          kicker: "vídeo para redes",
          tags: ["Montaje", "Formato de redes"],
          summary: "Pieza de un minuto con las actividades de un curso.",
          points: [
            {
              label: "Métodos",
              text: "Selección de material, montaje y adaptación al formato de redes.",
            },
          ],
        },
        {
          slug: "reel",
          title: "Reel promocional de producto",
          category: "video",
          kicker: "vídeo para redes",
          tags: ["Montaje", "Código QR"],
          summary: "Fotografías de modelos con la nueva colección y un código QR que enlaza a la web.",
          points: [
            {
              label: "Métodos",
              text: "Selección de material gráfico, montaje y llamada a la acción con QR.",
            },
          ],
        },
        {
          slug: "estudio-mercado",
          title: "Estudio de mercado y modelos de negocio",
          category: "study",
          kicker: "estudio",
          tags: ["Análisis de mercado", "Modelos de negocio", "Financiación"],
          summary: "Análisis de viabilidad de una idea y de sus alternativas.",
          points: [
            {
              label: "Métodos",
              text: "Sesiones de trabajo para definir el objetivo, análisis de mercado, público y vías de financiación, comparación de modelos de negocio y conclusiones con propuesta de alternativas.",
            },
          ],
        },
      ],
    },
    studio: {
      title: "Estudio",
      name: "Tentwright",
      statement: "Marca, web y software a medida, hechos a mano. Somos tres personas entre Almería y Lemgo, y contigo habla una sola.",
      you: "Tú",
      hint: "Toca un color para saber quién es.",
      team: [
        {
          key: "isabel",
          color: "#85ebba",
          name: "Isabel Martínez Castro",
          short: "Isabel",
          role: "Presencia digital y SEO",
          text: "Lleva a un negocio pequeño o a una fundación de cero a existir en internet: identidad, contenido, SEO local y web."
        },
        {
          key: "josh",
          color: "#ff8fb4",
          name: "Josh Rubio",
          short: "Josh",
          role: "Diseño de producto",
          text: "Une diseño de producto y desarrollo web: identidad, interfaces y código, de Figma a producción."
        },
        {
          key: "oswaldo",
          color: "#7fd0f5",
          name: "Oswaldo León",
          short: "Oswaldo",
          role: "Líder de tecnología",
          text: "Construye productos completos, de la idea a producción."
        }
      ],
      services: [
        {
          title: "Marca",
          text: "Símbolo, color, tipografía y una mini guía."
        },
        {
          title: "Web",
          text: "Diseño propio y puesta en marcha."
        },
        {
          title: "SEO",
          text: "Que te encuentren cerca, también en búsquedas con IA."
        },
        {
          title: "Software",
          text: "Apps y plataformas, con el alcance por escrito."
        }
      ],
      link: "Ver tentwright.com"
    },
    contact: {
      title: "Contacto",
      heading: "¿Hablamos?",
      marquee: ["¿Hablamos?", "Escríbeme", "Marca", "Contenido", "SEO", "Web"],
      description: "Contacto de Isabel Martínez Castro: correo y LinkedIn.",
      text: "Escríbeme por correo o por LinkedIn. Upwork, próximamente.",
      email: "Correo",
      linkedin: "LinkedIn",
      upwork: "Upwork: próximamente",
      intro: "Cuéntame qué necesitas y te respondo. Escríbeme por correo, por LinkedIn o con el formulario.",
      form: {
        title: "Déjame un mensaje",
        name: "Tu nombre",
        email: "Tu correo",
        subject: "Asunto",
        message: "Mensaje",
        send: "Enviar mensaje",
        hint: "Se abrirá tu aplicación de correo con el mensaje listo para enviar.",
        done: "Listo: revisa tu aplicación de correo y pulsa enviar.",
        sending: "Enviando…",
        sentOk: "Mensaje enviado. ¡Gracias, te respondo pronto!",
        error: "No se pudo enviar. Prueba otra vez o escríbeme directamente por correo.",
      },
    },
    projects: {
      view: "Ver proyecto",
      back: "Volver al trabajo",
      stack: "Tecnologías",
    },
    study: { overview: "Resumen" },
  },
  en: {
    meta: {
      title: "Isabel Martínez Castro | Brand, content, SEO and web",
      description:
        "Brand, content, SEO and web development for small businesses and foundations. Portfolio of Isabel Martínez Castro.",
    },
    nav: {
      home: "Home",
      work: "Work",
      about: "About",
      studio: "Studio",
      contact: "Contact",
      language: "Language",
    },
    hero: {
      eyebrow: "Brand · Content · SEO · Web",
      title: "Hi, I'm Isabel. I add color to small brands.",
      subtitle: "Brand, content, SEO and web development for businesses and foundations.",
      shop: {
        sign: "Your shop",
        label: "Drawing of a shop with no colour that gets painted",
        hint: "Move your mouse or finger to colour it, or pick a pot.",
        pots: [
          { key: "brand", label: "Brand", text: "Logo, palette, typography and tone: the sign and the awning." },
          { key: "content", label: "Content", text: "Video, photos and social media: what shows in the window." },
          { key: "seo", label: "SEO", text: "So people find you on Google when they search nearby." },
          { key: "web", label: "Web", text: "Custom websites with Next.js and React." },
        ],
      },
    },
    about: {
      title: "About me",
      rolesTitle: "What I do",
      proof: "See it in",
      roles: [
        {
          key: "brand",
          name: "Brand & Digital Presence Specialist",
          does: [
            "Identity: name, logo, palette, typography and rebrands",
            "Local presence: Google Business Profile and SEO",
            "Launch: domain, legal pages, donations and consent-based analytics",
            "Audience, market and business model research"
          ],
          proof: [
            "artedecco",
            "stl",
            "chevere",
            "seo-local",
            "estudio-mercado"
          ]
        },
        {
          key: "ux",
          name: "UX/UI designer",
          does: [
            "Structure and navigation for websites and apps",
            "Flows: sign-up, quote, contact and export",
            "Mobile design and accessibility: focus, keyboard and heading order",
            "Interfaces, components, microinteractions and redesigns"
          ],
          proof: [
            "stl",
            "artedecco",
            "iisaraw",
            "tentwright",
            "oswaldo"
          ]
        },
        {
          key: "web",
          name: "Front-end developer",
          does: [
            "Custom websites with Next.js, React and Tailwind CSS",
            "Animation with GSAP and Motion",
            "A desktop app in Python"
          ],
          proof: [
            "stl",
            "artedecco",
            "oswaldo",
            "iisaraw"
          ]
        },
        {
          key: "content",
          name: "Content creator",
          does: [
            "Product and venue photography",
            "Video and reels for social media",
            "Instagram posts and copy"
          ],
          proof: [
            "chevere",
            "video",
            "reel"
          ]
        }
      ],
      bio: [
        "I work with small businesses and foundations on web, local SEO, brand and content. I have taken a foundation from zero to being online, renewed the brand and website of a painting business and built IisaRAW, my photo developing app.",
        "I have worked face to face with the public and studied Social Work: I start from the client's needs and follow up until the job is done."
      ],
      methodTitle: "How I work",
      methodHint: "Drag the yellow dot or tap a step.",
      method: [
        {
          title: "Analysis",
          text: "I start from the client's problem before defining the solution."
        },
        {
          title: "Proposal",
          text: "I propose specific, prioritized initiatives."
        },
        {
          title: "Delivery",
          text: "I deliver on time."
        },
        {
          title: "Follow-up",
          text: "I check that what was delivered works and review the result."
        }
      ],
      techTitle: "Tools",
      tech: [
        {
          label: "Development",
          items: [
            "Next.js",
            "React",
            "JavaScript",
            "Tailwind CSS",
            "shadcn/ui",
            "GSAP",
            "Motion",
            "Astro",
            "Python"
          ]
        },
        {
          label: "Design and content",
          items: [
            "Canva",
            "CapCut",
            "Canon camera"
          ]
        },
        {
          label: "Presence and operations",
          items: [
            "Google Business Profile",
            "Google Analytics",
            "Google Workspace",
            "PayPal"
          ]
        },
        {
          label: "Domain and hosting",
          items: [
            "Spaceship",
            "Vercel"
          ]
        }
      ]
    },
    work: {
      title: "Work",
      description:
        "Projects and working methods: websites, brand, photography, a photo app, local positioning, video and market research.",
      view: "View the case study",
      hint: "Each project with its photos and what I did in it. You can grab the photos and move them.",
      photoHint: "photo you can move with the mouse or arrow keys",
      also: "Also",
      filters: { all: "All", web: "Web", brand: "Brand", app: "Apps", seo: "SEO", video: "Video", study: "Studies" },
      items: [
        {
          slug: "stl",
          title: "STL",
          category: "web",
          kicker: "web and digital launch",
          tags: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "GSAP", "Motion"],
          summary:
            "Identity, website and digital launch of the Fundación Seminario Teológico Libre: domain, legal pages, PayPal donations and SEO.",
          points: [{ label: "Role", text: "Brand, web and digital launch." }],
        },
        {
          slug: "artedecco",
          title: "Artedecco",
          category: "web",
          kicker: "brand and web",
          tags: [
            "Next.js",
            "React",
            "Tailwind CSS",
            "shadcn/ui",
            "GSAP",
            "Motion"
          ],
          summary: "Logo, website and social media for a painting, decoration and finishing business in El Ejido (Almería).",
          points: [
            {
              label: "The website",
              text: "Gallery of work, service area map and quote requests, built for local SEO."
            }
          ],
          thumbnail: {
            src: "/proyectos/artedecco/portada.webp",
            width: 1440,
            height: 810,
            alt: "Home page of the Artedecco website"
          },
          links: [
            {
              label: "Visit live site",
              href: "https://artedecco.com",
              external: true
            }
          ]
        },
        {
          slug: "chevere",
          title: "Chévere Cambur",
          category: "brand",
          kicker: "brand and photography",
          tags: [
            "Product photography",
            "Graphic design",
            "Social media"
          ],
          summary: "Digital presence for a newly opened Venezuelan café, growing along with the business.",
          points: [
            {
              label: "Done",
              text: "Photos of the café and its products, poster, shopfront sign and Instagram posts."
            },
            {
              label: "Next",
              text: "Menu and website."
            }
          ],
          thumbnail: {
            src: "/proyectos/chevere-cambur/tres-leches.webp",
            width: 1440,
            height: 960,
            alt: "Tres leches cake with dulce de leche on a pink background"
          }
        },
        {
          slug: "iisaraw",
          title: "IisaRAW",
          category: "app",
          kicker: "desktop app",
          tags: [
            "Python",
            "Tkinter",
            "rawpy",
            "NumPy",
            "Pillow"
          ],
          summary: "Free Windows app that develops Canon, Nikon and Sony RAW photos starting from the colour and brightness the camera stored.",
          points: [
            {
              label: "What it does",
              text: "Six previewable styles, manual adjustments, apply to all and export without touching the originals."
            },
            {
              label: "Tested",
              text: "Canon CR2 in real use; CR3, Nikon and Sony with sample photos."
            }
          ],
          thumbnail: {
            src: "/proyectos/iisaraw/app.webp",
            width: 1440,
            height: 810,
            alt: "IisaRAW window showing a photo and its six styles"
          },
          links: [
            {
              label: "Download",
              href: "https://github.com/issabelmartinezcastro-06/IisaRAW/releases/latest",
              external: true
            },
            {
              label: "View the code",
              href: "https://github.com/issabelmartinezcastro-06/IisaRAW",
              external: true
            }
          ]
        },
        {
          slug: "tentwright",
          title: "Tentwright",
          category: "web",
          kicker: "studio · co-founder",
          tags: [
            "Astro",
            "CSS",
            "JavaScript"
          ],
          summary: "Brand, web and custom software studio I co-founded, with its website as the centrepiece.",
          points: [
            {
              label: "The idea",
              text: "A 3D tent you can grab opens and closes the page, and a thread stitches the sections together."
            }
          ],
          thumbnail: {
            src: "/proyectos/tentwright/portada.webp",
            width: 1440,
            height: 810,
            alt: "Home of the Tentwright redesign with a 3D tent"
          },
          links: [{ label: "Visit live site", href: "https://tentwright.com", external: true }],
        },
        {
          slug: "oswaldo",
          title: "Oswaldo León's portfolio",
          category: "web",
          kicker: "web redesign",
          tags: [
            "HTML",
            "CSS",
            "JavaScript"
          ],
          summary: "Redesign of the portfolio of a backend, web and app developer.",
          points: [
            {
              label: "The idea",
              text: "A hanging ID card you can drag, a command palette and the site in six languages."
            },
            {
              label: "Release",
              text: "The redesign is not live yet."
            }
          ],
          thumbnail: {
            src: "/proyectos/portfolio-oswaldo/portada.webp",
            width: 1440,
            height: 900,
            alt: "Redesigned home with the hanging ID card"
          }
        },
        {
          slug: "seo-local",
          title: "Local positioning for a service business",
          category: "seo",
          kicker: "local seo",
          tags: ["Google Business Profile", "Local SEO"],
          summary: "A business with no digital presence starts to show up in searches in its area.",
          points: [
            { label: "Starting point", text: "An Instagram account with a single post." },
            {
              label: "Methods",
              text: "New contact identity, optimized Google Business Profile and a direct messaging channel.",
            },
            { label: "Result", text: "The business started to receive calls." },
          ],
        },
        {
          slug: "video",
          title: "Promotional video for Instagram",
          category: "video",
          kicker: "video for social media",
          tags: ["Editing", "Social formats"],
          summary: "One-minute piece showing the activities of a course.",
          points: [
            {
              label: "Methods",
              text: "Material selection, editing and adaptation to the social media format.",
            },
          ],
        },
        {
          slug: "reel",
          title: "Promotional product reel",
          category: "video",
          kicker: "video for social media",
          tags: ["Editing", "QR code"],
          summary: "Photographs of models wearing the new collection and a QR code linking to the website.",
          points: [
            {
              label: "Methods",
              text: "Selection of visual material, editing and a QR call to action.",
            },
          ],
        },
        {
          slug: "estudio-mercado",
          title: "Market research and business models",
          category: "study",
          kicker: "study",
          tags: ["Market analysis", "Business models", "Financing"],
          summary: "Feasibility analysis of an idea and its alternatives.",
          points: [
            {
              label: "Methods",
              text: "Working sessions to define the goal, analysis of the market, audience and funding routes, comparison of business models, and conclusions with proposed alternatives.",
            },
          ],
        },
      ],
    },
    studio: {
      title: "Studio",
      name: "Tentwright",
      statement: "Brand, web and custom software, made by hand. We are three people between Almería and Lemgo, and one of us talks with you.",
      you: "You",
      hint: "Tap a colour to see who it is.",
      team: [
        {
          key: "isabel",
          color: "#85ebba",
          name: "Isabel Martínez Castro",
          short: "Isabel",
          role: "Digital presence and SEO",
          text: "Takes a small business or foundation from zero to being online: identity, content, local SEO and web."
        },
        {
          key: "josh",
          color: "#ff8fb4",
          name: "Josh Rubio",
          short: "Josh",
          role: "Product design",
          text: "Joins product design and web development: identity, interfaces and code, from Figma to production."
        },
        {
          key: "oswaldo",
          color: "#7fd0f5",
          name: "Oswaldo León",
          short: "Oswaldo",
          role: "Technology lead",
          text: "Builds complete products, from idea to production."
        }
      ],
      services: [
        {
          title: "Brand",
          text: "Symbol, colour, typography and a short guide."
        },
        {
          title: "Web",
          text: "Custom design and launch."
        },
        {
          title: "SEO",
          text: "So you are found nearby, AI searches included."
        },
        {
          title: "Software",
          text: "Apps and platforms, with the scope in writing."
        }
      ],
      link: "Visit tentwright.com"
    },
    contact: {
      title: "Contact",
      heading: "Let's talk",
      marquee: ["Let's talk", "Write to me", "Brand", "Content", "SEO", "Web"],
      description: "Contact details for Isabel Martínez Castro: email and LinkedIn.",
      text: "Write to me by email or on LinkedIn. Upwork coming soon.",
      email: "Email",
      linkedin: "LinkedIn",
      upwork: "Upwork: coming soon",
      intro: "Tell me what you need and I will get back to you. Write by email, on LinkedIn or with the form.",
      form: {
        title: "Leave me a message",
        name: "Your name",
        email: "Your email",
        subject: "Subject",
        message: "Message",
        send: "Send message",
        hint: "Your email app will open with the message ready to send.",
        done: "Done: check your email app and press send.",
        sending: "Sending…",
        sentOk: "Message sent. Thank you, I will reply soon!",
        error: "It could not be sent. Try again or write to me directly by email.",
      },
    },
    projects: {
      view: "View project",
      back: "Back to work",
      stack: "Tech stack",
    },
    study: { overview: "Overview" },
  },
};

export function getDictionary(lang) {
  return dictionaries[lang] ?? dictionaries[defaultLocale];
}
