import { Routes } from '@angular/router';
import { projects } from './catalog';

const portfolio = () => import('./pages/proyectos/proyectos.page').then(m => m.ProyectosPage);
const studio = () => import('./pages/quienes-somos/quienes-somos.page').then(m => m.QuienesSomosPage);

export const routes: Routes = [
  { path: '', pathMatch: 'full', title: 'Carlos Mazzola | Arquitecto en Fuengirola y la Costa del Sol',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'proyectos', title: 'Proyectos | Carlos Mazzola Arquitectura', loadComponent: portfolio,
    data: { description: 'Archivo de obras nuevas, reformas integrales y bocetos de Carlos Mazzola. Fotografías, dibujos y comparativas de antes y después.' } },
  ...projects.map(project => ({
    path: 'proyectos/' + project.slug, title: project.title + ' | Carlos Mazzola Arquitectura',
    data: { project }, loadComponent: () => import('./pages/detail/detail.page').then(m => m.DetailPage)
  })),
  ...Object.entries({
    Estudio: 'Carlos Mazzola, arquitecto con estudio en Fuengirola. Del dibujo a la dirección de obra en la Costa del Sol.',
    Servicios: 'Proyectos de obra nueva, reformas, rehabilitación, dirección de obra, informes técnicos y tasaciones en Málaga.',
    Contacto: 'Contacta con Carlos Mazzola en Fuengirola por teléfono, correo electrónico o WhatsApp para hablar de tu proyecto.'
  }).map(([title, description]) => ({
    path: title.toLowerCase(), title: title + ' | Carlos Mazzola Arquitectura', loadComponent: studio,
    data: { description }
  })),
  { path: 'quienes-somos', redirectTo: 'estudio' },
  { path: '**', redirectTo: '' }
];
