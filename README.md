# Portafolio web — Carlos Muñiz

Portafolio profesional de **Carlos Muñiz**, estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico Superior de Irapuato (ITESI), enfocado en **desarrollo backend** con Python, Java y SQL.

El sitio funciona como carta de presentación técnica ante reclutadores y clientes: muestra perfil, stack tecnológico, proyectos con casos de estudio, trayectoria y un formulario de contacto.

🔗 **Sitio publicado:** https://carlosmuniz-dev.github.io/portafolio/
📄 **CV en PDF:** [docs/cv-carlos-muniz.pdf](docs/cv-carlos-muniz.pdf)

---

## Capturas de pantalla

| Escritorio | Móvil |
|---|---|
| ![Sección de inicio en escritorio](docs/capturas/escritorio.webp) | ![Sección de inicio en móvil](docs/capturas/movil.webp) |

![Catálogo de proyectos](docs/capturas/proyectos.webp)

---

## Secciones

1. **Hero:** nombre, título profesional, propuesta de valor y botones para descargar el CV, ir a contacto y abrir GitHub.
2. **Sobre mí:** presentación personal y datos rápidos (ubicación, semestre, inglés, disponibilidad).
3. **Habilidades:** stack clasificado por áreas (Lenguajes, Backend y APIs, Bases de datos, Herramientas, Estoy aprendiendo), sin barras de porcentaje.
4. **Proyectos:** 4 tarjetas con captura, problema resuelto, etiquetas de tecnologías y enlaces a código y demo. Dos de ellas abren un **modal de caso de estudio** con arquitectura, retos técnicos y métricas.
5. **Trayectoria:** formación en el ITESI, experiencia, certificaciones, concursos y eventos.
6. **Contacto:** formulario con validación en JavaScript y enlaces a correo, LinkedIn y GitHub.

## Tecnologías empleadas

- **HTML5** semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `dialog`)
- **CSS3**: variables, Flexbox, Grid, `clamp()`, media queries *mobile-first*, modo claro/oscuro
- **JavaScript** (vanilla, sin dependencias): `IntersectionObserver`, `<dialog>`, `fetch`, `localStorage`
- **Google Fonts**: Space Grotesk, Inter y JetBrains Mono
- **GitHub Pages** para el despliegue

## Características técnicas

- **Responsivo y mobile-first:** puntos de quiebre en 640 px (tableta) y 960 px (escritorio), sin desbordamiento horizontal en 375 px.
- **Accesibilidad:** enlace «Saltar al contenido», textos alternativos en todas las imágenes, foco visible, `aria-expanded` en el menú, `aria-live` en los mensajes del formulario, contraste WCAG AA y respeto a `prefers-reduced-motion`.
- **Rendimiento:** imágenes en **WebP** (13–20 KB cada una) con `width`/`height` y `loading="lazy"`, íconos SVG en línea, JavaScript con `defer` y sin librerías externas.
- **Modo claro/oscuro:** sigue la preferencia del sistema y recuerda la elección del usuario.
- **Formulario:** valida nombre, correo, asunto y mensaje (longitud mínima y máxima) antes de enviar; incluye un campo trampa contra spam. Si Formspree no está configurado, abre el cliente de correo con el mensaje listo.
- **SEO básico:** `title`, `meta description`, etiquetas Open Graph y favicon.

## Estructura de archivos

```
portafolio/
├── index.html              # Página principal (one page)
├── css/
│   └── styles.css          # Estilos mobile-first y temas
├── js/
│   └── main.js             # Menú, tema, modales y validación
├── assets/
│   └── img/                # Capturas de proyectos (WebP), avatar y favicon (SVG)
├── docs/
│   ├── cv-carlos-muniz.pdf # CV descargable
│   ├── cv.html             # Fuente del CV
│   └── capturas/           # Imágenes usadas en este README
├── .gitignore
└── README.md
```

## Ejecutar en local

No requiere instalación. Basta con abrir `index.html` en el navegador o levantar un servidor local:

```bash
python -m http.server 5500
```

Y visitar `http://localhost:5500`.

## Despliegue en GitHub Pages

1. Crear un repositorio público en GitHub (por ejemplo `portafolio`).
2. Subir el proyecto:
   ```bash
   git remote add origin https://github.com/USUARIO/portafolio.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. El sitio queda publicado en `https://USUARIO.github.io/portafolio/`.

## Configurar el formulario (opcional)

1. Crear una cuenta gratuita en [Formspree](https://formspree.io) y un formulario nuevo.
2. Reemplazar `TU_ID` en el atributo `action` del formulario en `index.html` por el ID que da Formspree.

## Autor

**Carlos Muñiz** — Ingeniería en Sistemas Computacionales, ITESI
✉️ munix248@gmail.com · [LinkedIn](https://www.linkedin.com/in/carlosmuniz-dev) · [GitHub](https://github.com/carlosmuniz-dev)
