# Arquitecto Mazzola · versión 2

La rama de revisión funciona sin WordPress. Las 23 fichas y 115 imágenes proceden del catálogo público de arquitectomazzola.com, consultado el 15 de diciembre de 2026. La selección de portada es Las Farolas, Nueva Andalucía y Elviria. De la carpeta public/images de la versión anterior solo se publica portrait.jpg, el retrato que aparece en «Nosotros».

## Portadas reconstruidas

Las tres vistas de portada son recreaciones con IA de fotografías del catálogo. La versión de la galería de cada proyecto conserva los originales. Las recreaciones pueden diferir en detalles de carpintería, vegetación, mobiliario, reflejos e iluminación. Conviene validarlas con el estudio antes de su publicación.

La herramienta integrada de edición de imágenes generó PNG de 1672 × 941. El comando `node scripts/export-hero.mjs` convierte los PNG locales de `tmp/portadas` a WebP de 1280 × 720, 1920 × 1080 y 3840 × 2160. La última entrega es un reescalado a UHD. Los WebP están incluidos en la rama y no hace falta regenerarlos para compilar.

### Instrucciones de edición empleadas

Se usó la siguiente instrucción común, seguida del ajuste correspondiente a cada archivo.

> Precise photographic restoration and super-resolution of the supplied architectural photograph. Render a real 3840 × 2160 pixel landscape 4K photograph with maximum fine detail, full bleed. This is a real architect's built work. Recreate this exact image and framing, same camera point, lens, exact proportions, number and positions of every opening, balcony, railing, stair, arch, roof, plants, reflections, materials, vegetation and light. Maintain the actual building absolutely unchanged. Improve clarity of fine textures, remove JPEG blocks, aliasing, grain, pixelation and blown highlights. Crisp fine edges, realistic photography, natural editorial color and nuanced highlight/shadow recovery, no HDR halos, no new architecture, new furniture, embellishments, extra windows, text or people. If necessary extend only the surroundings on the left and right to keep the building and pool in the same relative position.

- **las-farolas/1.jpg** — Keep the centered cream villa with two street-level porch arches, original stairs, white balustrade wrapping around right side, EXACT window positions and tiled eaves. Maintain perfect reflection in blue swimming pool, low viewpoint, afternoon sunlight.
- **nueva-andalucia/5.jpg** — Keep the white villa, one rectangular upper left volume with metal balcony, original tiled roof planes, exact positions of openings and shadows, green cypresses, trees and small curved edge of swimming pool. Remove only the work ladder, loose boxes and temporary debris on the patio.
- **elviria/5.jpg** — Maintain the existing large tiled veranda, white arches on square columns, timber table, terracotta planter, shadow patterns and sliver of pool exactly.

## Galería y cuaderno de obra

Las 115 imágenes originales siguen en `public/obras`. El visor ofrece «Ver original» en cada imagen reconstruida. Los comparadores de reforma utilizan exclusivamente los archivos originales. Las imágenes de estado previo, obra en curso, dibujos y alzados se mantienen sin reconstruir.

El cuaderno combina el croquis 2 de Elviria con la vista 5 del porche. Un trazado SVG interpreta el cambio de perspectiva. La segunda hoja enlaza el croquis 5 de El Paraíso con el render 1 de la misma vivienda. Son imágenes de proyecto. Los botones permiten volver al dibujo o avanzar por las cinco hojas. Con movimiento reducido se muestran enlaces estáticos.

Las reconstrucciones de las galerías se generaron individualmente a partir de cada JPEG. Los originales de edición locales se guardan en `tmp/recreaciones/identificador--número.png`. Con esos archivos, `node scripts/export-archive.mjs` produce tres WebP por vista en `public/recreaciones` con 960, 1920 y 3840 píxeles en el lado largo. Mantiene las proporciones del PNG y escribe los anchos reales en `src/app/restored.ts`. El mayor tamaño se obtiene mediante reescalado. Los WebP y sus dimensiones se incluyen en la rama para que la compilación no necesite los PNG.

### Instrucciones de edición de las galerías

> Use case: precise architectural image restoration. The single supplied image is the EXACT edit target, not a style reference. Deliver one high fidelity clean 4K full-bleed version. Reconstruct fine texture conservatively and resolve compression, low resolution, grain and haze. Professional editorial architecture finish, nuanced tonal detail. STRICT: same aspect ratio and orientation as source, identical framing and perspective, original lighting, materials and colors. Do not redesign, restage, mirror, crop or extend. Maintain EVERY architectural line, all original windows and divisions, rooflines, balconies, pillars, openings, furniture and landscaping one-for-one. Do not modernize anything. Preserve existing signage and markings exactly, do not invent lettering, do not add watermarks, props or people. No borders, no montage.

Se añadió una de estas dos instrucciones según la vista de referencia.

- Keep as a natural photograph.
- This source is an architectural visualization. Preserve its exact design as a render.

## Desarrollo y revisión

- Instalar con `npm ci` y ejecutar `npm start`.
- Probar con `npm test -- --watch=false --browsers=ChromeHeadless`.
- Generar con `npm run build`. El paquete estático queda en `dist/mazzola-arquitectura/browser`. Cada página tiene su propio HTML. El paso postbuild verifica enlaces y archivos, y genera el sitemap cuando conoce el origen del despliegue (SITE_URL o las variables de Netlify).
- En local, probar las rutas directas desde un servidor estático. Las redirecciones de public/_redirects se aplican en Netlify.

## Archivo

Cada proyecto de src/app/catalog.ts usa el identificador de su ficha de origen (/trabajos/identificador/). Las fotos en public/obras/identificador se numeran desde 1 siguiendo el orden de las imágenes completas de la ficha original. Los títulos, categorías y asociaciones de imágenes parten de las [dos páginas de obras](https://arquitectomazzola.com/obras-realizadas/). Se conserva la errata de la URL de Nueva Andalucía I para mantener el enlace anterior.

Las descripciones y la presentación en primera persona son propuestas editoriales para revisar con Carlos. Algunas fotos muestran obra en curso. Los comparadores enfrentan vistas de archivo tomadas en momentos y ángulos distintos. Las visualizaciones identificables se rotulan como renders. Se omite el número de calle hasta que se confirme.

## Correspondencia de archivos

### [Clínica Las Palmeras](https://arquitectomazzola.com/trabajos/clinica-las-palmeras/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-Clínica-Las-Palmeras-después.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-Clínica-Las-Palmeras-antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-sala-de-espera-1.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-sala-de-espera-2.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-01-Recepción.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-07-Laboratorio.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-06-Consulta-2.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-05-Consulta-2.jpg)
- [9.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-03-Consulta1.jpg)
- [10.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LasPalmeras-04-Consulta1.jpg)

### [Croquis de Elviria](https://arquitectomazzola.com/trabajos/croquis-elviria/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-1.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria.jpg)

### [Fachada posterior](https://arquitectomazzola.com/trabajos/croquis-fachada-posterior/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Croquis-Fachada-Posterior.jpg)

### [Croquis de Nueva Andalucía I](https://arquitectomazzola.com/trabajos/croquis-nueva-andalucia-i/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_1-Croquis-Nueva-Andalucia-I.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_2-Croquis-Nueva-Andalucia-I.jpg)

### [Croquis de Nueva Andalucía](https://arquitectomazzola.com/trabajos/croquis-nueva-andalucia/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Croquis-Nueva-Andalucia.jpg)

### [Reforma de terraza](https://arquitectomazzola.com/trabajos/croquis-reforma-terraza/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Croquis-Reforma-Terraza.jpg)

### [Edificio Alarcón](https://arquitectomazzola.com/trabajos/edificio-alarcon/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/P2230401.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/P2230398.jpg)

### [Edificio Condes de San Isidro](https://arquitectomazzola.com/trabajos/edificio-condes-de-san-isidro/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/12082009001.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/12082009.jpg)

### [El Paraíso](https://arquitectomazzola.com/trabajos/el-paraiso/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_El-Paraiso.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_El-Paraiso1.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_El-Paraiso2.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_El-Paraiso3.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_El-Paraiso4.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_El-Paraiso5.jpg)

### [Elviria I](https://arquitectomazzola.com/trabajos/elviria-i/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-02-Fachada-después.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-01-Fachada-antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-02-Terraza-antes.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-02-Terraza-después.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-03-Piscina-antes.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-03-Piscina-después.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-I-Elviria-Tom-2.jpg)

### [Elviria](https://arquitectomazzola.com/trabajos/elviria/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-02-Fachada-después.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-02-Fachada-antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-03-Fachada-después.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-03-Fachada-antes.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-08-Fachada-Posterior.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-06-Fachada-Posterior-despues.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-07-Piscina-despues.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-06-Fachada-Posterior-antes.jpg)
- [9.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-05-Baño-después.jpg)
- [10.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-09-bano.jpg)
- [11.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-05-Baño-antes.jpg)
- [12.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-04-Dormitorio-después.jpg)
- [13.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-02-Salón-después.jpg)
- [14.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Elviria-02-Salón-antes.jpg)

### [Juzgado](https://arquitectomazzola.com/trabajos/juzgado/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/render-edificio-1y2-31.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/render-edificio-1y2-29.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/P2230402.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/P2230400.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/P2230399.jpg)

### [La Sierrezuela](https://arquitectomazzola.com/trabajos/la-sierrezuela/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-1.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-2.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-3.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-4.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-5.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-6.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-7.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-8.jpg)
- [9.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-9.jpg)
- [10.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-10.jpg)
- [11.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LaSierrezuela-11.jpg)

### [Las Farolas](https://arquitectomazzola.com/trabajos/las-farolas/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-Entrada-después.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-Entrada-antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-Después.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-Antes.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-04-Escalera.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-03-Baño.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-02-Dormitorio.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Las-Farolas-01-Dormitorio.jpg)

### [Los Boliches](https://arquitectomazzola.com/trabajos/los-boliches/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LosBoliches2.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LosBoliches1.jpg)

### [Los Claveles](https://arquitectomazzola.com/trabajos/los-claveles/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Los-Claveles-01-Después.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Los-Claveles-01-Antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Los-Claveles-02-Después.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Los-Claveles-02-Antes.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Los-Claveles-03-Piscina-después.jpg)

### [Los Pacos](https://arquitectomazzola.com/trabajos/los-pacos/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LosPacos2.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_LosPacos1.jpg)

### [Mirador de la Sierrezuela](https://arquitectomazzola.com/trabajos/mirador-de-la-sierrezuela/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_Mazzola_Miradordelasierrezuela.jpg)

### [Nueva Andalucía II](https://arquitectomazzola.com/trabajos/nueva-andalucia-ii/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-1-Croquis-Nueva-Andalucia-I.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-1-Fachada-Principal-antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-1-Fachada-Principal-despues.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-2-Croquis-Nueva-Andalucia-I.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-2-Fachada-Ingreso-antes.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-2-Fachada-Ingreso-despues.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-3-Fachada-Piscina-antes.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-II-3-Fachada-Piscina-despues.jpg)

### [Nueva Andalucía](https://arquitectomazzola.com/trabajos/nueva-andalucia/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia03-Patio-después.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia03-Patio-antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-AndaluciaPiscina-noche.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-AndaluciaPiscina-noche-1.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia02-Patio-después.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia02-Patio-antes.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia01-Fachada-después.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia01-Fachada-antes.jpg)

### [Nueva Andalucía I](https://arquitectomazzola.com/trabajos/nueva-andaucia-i/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-1-Despues.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-1-Antes.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-2-Despues.jpg)
- [4.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-2-Antes.jpg)
- [5.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-3-Despues.jpg)
- [6.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-3-Antes.jpg)
- [7.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-4-Despues.jpg)
- [8.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-4-Antes.jpg)
- [9.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-5-Despues.jpg)
- [10.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-5-Antes.jpg)
- [11.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-6-Despues.jpg)
- [12.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_mazzola_Nueva-Andalucia-I-6-Antes.jpg)

### [Posta Carreta](https://arquitectomazzola.com/trabajos/posta-carreta-cordoba-argentina/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_Mazzola_PostaCarreta_Argentina-2.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_Mazzola_PostaCarreta_Argentina-1.jpg)
- [3.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_Mazzola_PostaCarreta_Argentina-3.jpg)

### [Riviera](https://arquitectomazzola.com/trabajos/riviera/)

- [1.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_Mazzola_Riviera-2.jpg)
- [2.jpg](https://arquitectomazzola.com/wp-content/uploads/2017/09/Carlos_Mazzola_Riviera-1.jpg)
