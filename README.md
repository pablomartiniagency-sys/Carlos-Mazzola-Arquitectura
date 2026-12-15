# Mazzola Arquitectura

Para la **versión 2.0**, consulta [la guía de compilación y el inventario de obras](ARCHIVO.md). La documentación que sigue describe el prototipo original y se conserva como referencia histórica.

## 1. Descripción del proyecto
Este proyecto es una aplicación web premium para **Mazzola Arquitectura**, el estudio de un arquitecto senior con extensa trayectoria profesional. Ha sido desarrollada utilizando **Angular 19** con **TypeScript** y **Standalone Components**. La web está diseñada para transmitir experiencia, solvencia técnica y un profundo conocimiento del oficio arquitectónico a través de una interfaz moderna, limpia y atemporal.

## 2. Objetivo visual y de marca
La dirección artística de este proyecto busca alejarse de plantillas genéricas o estéticas corporativas estándar. Se inspira en el diseño editorial y en las webs de estudios de arquitectura de primer nivel (boutique y premium).
- **Arquitectura premium:** Sensación de alto nivel desde el primer impacto.
- **Diseño editorial:** Composiciones cuidadas, con ritmo visual y asimetrías sutiles.
- **Estética sobria y refinada:** Sin estridencias, evitando elementos recargados.
- **Mucho espacio en blanco:** El "aire" es fundamental para darle respiro a la lectura y a las imágenes.
- **Tipografía elegante:** Combinación de una fuente serif clásica y sofisticada para títulos con una sans-serif limpia para textos largos.
- **Colores neutros:** Tonos marfil, piedra, y arena, complementados con negro carbón.
- **Sensación global:** Experiencia, confianza, precisión técnica y serenidad.

## 3. Stack tecnológico
El proyecto está construido sobre las siguientes tecnologías y metodologías:
- **Angular 19** (Framework principal)
- **TypeScript** (Lenguaje)
- **Standalone components** (Arquitectura sin NgModules)
- **Angular Router** (Navegación fluida y animaciones de vista)
- **HTML semántico** (Mejora de accesibilidad y SEO)
- **CSS puro moderno** (Uso de Flexbox, CSS Grid y variables nativas)
- **CSS variables** (Para el sistema de diseño y paleta de colores)
- **Responsive design avanzado** (Adaptación impecable a cualquier dispositivo mediante `clamp()` y media queries)

## 4. Instalación y ejecución
Para ejecutar el proyecto en tu entorno local, asegúrate de tener instalado Node.js (versión LTS).

Si aún no tienes Angular CLI instalado de forma global, ejecuta:
```bash
npm install -g @angular/cli
```

Luego, instala las dependencias y levanta el servidor de desarrollo:
```bash
npm install
npm start
# O alternativamente: ng serve
```

La aplicación estará disponible en `http://localhost:4200/`.

## 5. Estructura de carpetas
El proyecto sigue una estructura estricta y modular:

```text
src/
  app/
    pages/
      home/
        home.page.ts
        home.page.html
        home.page.css
      quienes-somos/
        quienes-somos.page.ts
        quienes-somos.page.html
        quienes-somos.page.css
    components/
      header/
        header.component.ts
        header.component.html
        header.component.css
      footer/
        footer.component.ts
        footer.component.html
        footer.component.css
```

**Normas de estructura:**
- Las páginas completas deben vivir siempre dentro de `src/app/pages/`.
- Los componentes reutilizables (header, footer, cards, etc.) deben vivir siempre dentro de `src/app/components/`.
- Cada página/componente cuenta con exactamente tres archivos:
  - `.ts` (Lógica)
  - `.html` (Estructura visual)
  - `.css` (Estilos encapsulados)

## 6. Rutas actuales
El proyecto cuenta con la siguiente configuración de `Angular Router`:
- `/` → Carga **HomePage** (Página principal)
- `/quienes-somos` → Carga **QuienesSomosPage** (Página del perfil y filosofía del estudio)
- Cualquier otra ruta redirigirá automáticamente a `/`.

## 7. Convenciones de desarrollo
Para mantener la escalabilidad y la pureza del código, se deben seguir estas reglas:
- **Standalone Components:** Todos los componentes, directivas y pipes deben ser *standalone*.
- **Sin librerías UI externas:** No usar Bootstrap, Angular Material, Tailwind CSS, ni plantillas genéricas. Todo el estilo debe construirse a medida.
- **Evitar dependencias pesadas:** Instalar librerías de terceros únicamente cuando esté estrictamente justificado y no se pueda resolver con Angular o Vanilla JS.
- **HTML Semántico:** Usar etiquetas como `<article>`, `<section>`, `<nav>`, `<header>`, `<footer>` correctamente.
- **CSS Encapsulado:** Mantener los estilos de cada componente en su propio archivo `.css`. Evitar estilos globales salvo para variables, reset y utilidades base (en `styles.css`).
- **Nombres de clases:** Usar nombres claros y descriptivos (tipo BEM ligero o semánticos).
- **Responsive:** Mantener el enfoque *Mobile First* / *Responsive* sin romper la estética.

## 8. Guía de diseño

### Paleta de colores (Variables CSS)
- `--color-bg` (`#FBFBF9`): **Fondo marfil / blanco cálido.** Usado como fondo principal de la web.
- `--color-bg-soft` (`#F2EFEA`): **Fondo arena suave.** Usado para diferenciar secciones (como *Introducción* o *Servicios*) sin generar un contraste brusco.
- `--color-text` (`#1C1C1A`): **Texto negro carbón.** Usado para títulos y textos principales, más elegante que el negro puro `#000`.
- `--color-muted` (`#73706A`): **Texto gris piedra.** Usado para subtítulos, fechas o descripciones secundarias.
- `--color-accent` (`#A88663`): **Acento bronce/terracota.** Usado discretamente para hovers, numeraciones y detalles visuales sutiles.
- `--color-border` (`#E5E2DC`): **Bordes finos.** Líneas divisorias muy sutiles.
- `--color-dark` (`#121211`): **Fondo oscuro.** Usado en el Footer o en la sección de *Filosofía* para generar contraste editorial.

### Tipografía
- **Títulos (`Cormorant Garamond`):** Elegante, clásica, con remates finos. Transmite experiencia y atemporalidad.
- **Textos (`Inter`):** Neutra, legible, muy limpia en tamaños pequeños para equilibrar el clasicismo de los títulos.

## 9. Contenido pendiente de reemplazar
La web actual es una primera versión que utiliza *placeholders* (marcadores de posición) que deberán ser sustituidos por el contenido real del cliente:
- Imágenes de proyectos (en Home > Proyectos destacados).
- Retrato profesional o foto del estudio (en Quiénes Somos > Perfil).
- Nombre comercial definitivo del estudio (actualmente "Mazzola Arquitectura").
- Datos de contacto reales: email (`estudio@...`), teléfono, dirección exacta y enlace a Google Maps en el footer.
- Biografía exacta y currículum del arquitecto.
- Textos y nombres reales de los proyectos destacados.

## 10. Próximas páginas recomendadas
La arquitectura actual permite un crecimiento modular. Los siguientes pasos lógicos serían crear:
- **Proyectos (`/proyectos`):** Un listado en formato grid con todos los trabajos del estudio (filtrable por "Residencial", "Rehabilitación", etc.).
- **Detalle de proyecto (`/proyectos/:slug`):** Una página altamente visual dedicada a un solo proyecto, con galería de fotos a pantalla completa, planos técnicos y memoria descriptiva.
- **Servicios (`/servicios`):** Desglose detallado de qué hace el estudio y cómo puede ayudar al cliente.
- **Contacto (`/contacto`):** Formulario de contacto, mapa y datos directos.
- **Publicaciones/Blog (`/publicaciones` o `/diario`):** Un espacio para notas de prensa, premios, reflexiones arquitectónicas o novedades de obras.

## 11. Notas para futuras mejoras
- **Formulario de contacto:** Añadir validaciones con `ReactiveFormsModule` y conectarlo a un servicio backend o servicio de envíos (tipo Formspree o Resend).
- **Optimización de imágenes:** Una vez que se tengan las imágenes finales, asegurarse de servirlas en formatos de nueva generación (WebP o AVIF) y usar la directiva `NgOptimizedImage` (`ngSrc`) de Angular.
- **SEO Avanzado:** Utilizar los servicios `Title` y `Meta` de Angular para dinamizar las etiquetas `<title>` y `<meta description>` según la página en la que se encuentre el usuario.
- **Sitemap y SSR:** Configurar Angular Universal (SSR / SSG) y generar un `sitemap.xml` para asegurar que Google indexe todos los proyectos sin depender del renderizado del cliente.
- **Gestor de Contenidos (CMS):** Si el estudio desea actualizar los proyectos por su cuenta frecuentemente, plantear la integración de un Headless CMS (como Sanity, Strapi o Contentful).
- **Multiidioma:** Si el estudio atrae a clientes internacionales, preparar la web con `@angular/localize` o `ngx-translate`.
