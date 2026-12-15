import { restored } from './restored';

export interface Project {
  slug: string;
  title: string;
  category: 'Obra nueva' | 'Reforma integral' | 'Bocetos';
  description: string;
  cover: number;
  labels: string[];
  comparison?: [number, number];
}

// Keep original slugs (including "nueva-andaucia-i") for existing links.
export const projects: Project[] = [
  {
    slug: "las-farolas",
    title: "Las Farolas",
    category: "Reforma integral",
    description: "El acceso, el jardín y las estancias interiores de una vivienda organizada alrededor de la piscina.",
    cover: 1,
    labels: ["Entrada después","Entrada antes","Jardín después","Jardín antes","Escalera","Baño","Dormitorio","Dormitorio"],
    comparison: [2,1]
  },
  {
    slug: "el-paraiso",
    title: "El Paraíso",
    category: "Obra nueva",
    description: "Del dibujo a las vistas tridimensionales de una casa de una planta abierta al jardín.",
    cover: 2,
    labels: ["Render · Vista exterior","Render · Piscina","Render · Patio","Render · Dormitorio","Croquis","Estudio de volúmenes"]
  },
  {
    slug: "nueva-andalucia",
    title: "Nueva Andalucía",
    category: "Reforma integral",
    description: "Una reforma vista desde tres puntos de la casa. La fachada de acceso, el patio y la relación del porche con el jardín.",
    cover: 5,
    labels: ["Patio después","Patio antes","Piscina al anochecer","Iluminación de la piscina","Jardín después","Jardín antes","Fachada después","Fachada antes"],
    comparison: [6,5]
  },
  {
    slug: "croquis-nueva-andalucia",
    title: "Croquis de Nueva Andalucía",
    category: "Bocetos",
    description: "Un estudio de los volúmenes de la vivienda y la inclinación de sus cubiertas.",
    cover: 1,
    labels: ["Perspectiva a mano alzada"]
  },
  {
    slug: "elviria",
    title: "Elviria",
    category: "Reforma integral",
    description: "El porche de arcos da continuidad al salón y crea una zona de sombra junto a la piscina.",
    cover: 5,
    labels: ["Acceso después","Acceso antes","Fachada después","Fachada antes","Porche","Fachada posterior después","Piscina","Fachada posterior antes","Baño después","Ducha","Baño antes","Dormitorio","Salón después","Salón antes"],
    comparison: [8,6]
  },
  {
    slug: "la-sierrezuela",
    title: "La Sierrezuela",
    category: "Obra nueva",
    description: "Una vivienda de ladrillo y teja. Las perspectivas del proyecto se pueden recorrer junto a las fotografías de la obra.",
    cover: 1,
    labels: ["Acceso peatonal","Entrada","Patio","Fachada lateral","Porche","Piscina","Render · Pérgola","Render · Piscina","Render · Jardín","Render · Vista aérea","Render · Entrada"]
  },
  {
    slug: "elviria-i",
    title: "Elviria I",
    category: "Reforma integral",
    description: "El cambio de pavimento y la nueva pérgola transforman la terraza sobre la piscina.",
    cover: 4,
    labels: ["Fachada en obra","Fachada antes","Terraza antes","Terraza después","Piscina antes","Piscina después","Alzado"],
    comparison: [3,4]
  },
  {
    slug: "nueva-andalucia-ii",
    title: "Nueva Andalucía II",
    category: "Reforma integral",
    description: "Los croquis anticipan cómo cambia la casa al abrir nuevas terrazas hacia el jardín.",
    cover: 6,
    labels: ["Croquis de fachada","Fachada principal antes","Render · Fachada principal","Croquis de acceso","Acceso antes","Render · Acceso","Piscina antes","Render · Piscina"],
    comparison: [5,6]
  },
  {
    slug: "nueva-andaucia-i",
    title: "Nueva Andalucía I",
    category: "Reforma integral",
    description: "Una reforma que abarca desde el perímetro de la piscina hasta la distribución de la cocina y el comedor.",
    cover: 3,
    labels: ["Fachada después","Fachada antes","Piscina después","Piscina antes","Cocina después","Cocina antes","Salón después","Salón antes","Terraza después","Terraza antes","Comedor después","Comedor antes"],
    comparison: [4,3]
  },
  {
    slug: "mirador-de-la-sierrezuela",
    title: "Mirador de la Sierrezuela",
    category: "Obra nueva",
    description: "Una perspectiva frontal estudia la entrada y la iluminación exterior al caer la tarde.",
    cover: 1,
    labels: ["Render · Fachada principal"]
  },
  {
    slug: "los-claveles",
    title: "Los Claveles",
    category: "Reforma integral",
    description: "El porche y el patio junto a la piscina, antes y después de la reforma.",
    cover: 3,
    labels: ["Vivienda después","Vivienda antes","Porche después","Porche antes","Piscina"],
    comparison: [4,3]
  },
  {
    slug: "clinica-las-palmeras",
    title: "Clínica Las Palmeras",
    category: "Reforma integral",
    description: "Reforma de una clínica dental, desde la entrada y la sala de espera hasta los gabinetes y el laboratorio.",
    cover: 3,
    labels: ["Fachada después","Fachada antes","Recepción","Sala de espera","Mostrador","Laboratorio","Consulta","Gabinete","Equipo dental","Mobiliario"],
    comparison: [2,1]
  },
  {
    slug: "posta-carreta-cordoba-argentina",
    title: "Posta Carreta",
    category: "Obra nueva",
    description: "Córdoba, Argentina. La galería elevada y las vistas del terreno, documentadas con fotografías y alzados.",
    cover: 1,
    labels: ["Galería","Terraza","Alzados"]
  },
  {
    slug: "edificio-alarcon",
    title: "Edificio Alarcón",
    category: "Obra nueva",
    description: "Balcones y huecos repetidos marcan el ritmo de la fachada de ladrillo.",
    cover: 1,
    labels: ["Fachada","Vista desde la calle"]
  },
  {
    slug: "edificio-condes-de-san-isidro",
    title: "Edificio Condes de San Isidro",
    category: "Obra nueva",
    description: "Fachada urbana con balcones y locales en planta baja.",
    cover: 2,
    labels: ["Vista desde la calle","Fachada"]
  },
  {
    slug: "juzgado",
    title: "Juzgado",
    category: "Obra nueva",
    description: "Dos perspectivas de proyecto y fotografías del entorno urbano.",
    cover: 1,
    labels: ["Render · Perspectiva","Render · Alzado","Entorno urbano","Fachada a la calle","Detalle de fachada"]
  },
  {
    slug: "los-pacos",
    title: "Los Pacos",
    category: "Obra nueva",
    description: "Una fachada de tonos cálidos con balcones y accesos a pie de calle.",
    cover: 1,
    labels: ["Fachada","Vista desde la calle"]
  },
  {
    slug: "los-boliches",
    title: "Los Boliches",
    category: "Obra nueva",
    description: "La entrada y el balcón de una casa entre medianeras.",
    cover: 1,
    labels: ["Vista frontal","Detalle de entrada"]
  },
  {
    slug: "croquis-fachada-posterior",
    title: "Fachada posterior",
    category: "Bocetos",
    description: "Estudio del alero y de los grandes huecos de la fachada posterior.",
    cover: 1,
    labels: ["Perspectiva a lápiz"]
  },
  {
    slug: "croquis-elviria",
    title: "Croquis de Elviria",
    category: "Bocetos",
    description: "Dos perspectivas de la vivienda dibujadas a mano.",
    cover: 2,
    labels: ["Acceso","Porche"]
  },
  {
    slug: "croquis-nueva-andalucia-i",
    title: "Croquis de Nueva Andalucía I",
    category: "Bocetos",
    description: "Dos aproximaciones al volumen de la vivienda desde el exterior.",
    cover: 1,
    labels: ["Fachada","Acceso"]
  },
  {
    slug: "croquis-reforma-terraza",
    title: "Reforma de terraza",
    category: "Bocetos",
    description: "La terraza vista desde el interior del espacio cubierto.",
    cover: 1,
    labels: ["Perspectiva de la terraza"]
  },
  {
    slug: "riviera",
    title: "Riviera",
    category: "Bocetos",
    description: "Dos dibujos a mano alzada exploran la esquina y los voladizos del edificio.",
    cover: 1,
    labels: ["Perspectiva exterior","Estudio de esquina"]
  }
];

export function photo(project: Project, number = project.cover) {
  return '/obras/' + project.slug + '/' + number + '.jpg';
}

const covers = new Set(['las-farolas--1', 'nueva-andalucia--5', 'elviria--5']);

function edition(project: Project, number: number) {
  const id = project.slug + '--' + number;
  if (covers.has(id)) {
    const edges = [1280, 1920, 3840];
    return { base: '/portadas/' + project.slug, edges, widths: edges };
  }
  return restored[id] && { base: '/recreaciones/' + id, edges: [960, 1920, 3840], widths: restored[id] };
}

export function enhanced(project: Project, number = project.cover) {
  return !!edition(project, number);
}

export function artwork(project: Project, number = project.cover) {
  const image = edition(project, number);
  return image ? image.base + '-1920.webp' : photo(project, number);
}

export function variants(project: Project, number = project.cover) {
  const image = edition(project, number);
  return image ? image.edges.map((edge, i) =>
    image.base + '-' + edge + '.webp ' + image.widths[i] + 'w').join(', ') : null;
}

export function caption(project: Project, number = project.cover) {
  return project.labels[number-1] + (enhanced(project, number) ? ' · Recreación con IA' : '');
}
