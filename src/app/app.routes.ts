import { Routes } from '@angular/router';
import { projects } from './catalog';
import { legalPages } from './studio';

const portfolio = () => import('./pages/proyectos/proyectos.page').then(m => m.ProyectosPage);
const studio = () => import('./pages/quienes-somos/quienes-somos.page').then(m => m.QuienesSomosPage);

export const routes: Routes = [
  { path: '', pathMatch: 'full', title: 'Arquitecto Mazzola | Arquitectura en Fuengirola y la Costa del Sol',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'proyectos', title: 'Proyectos | Arquitecto Mazzola', loadComponent: portfolio,
    data: { description: 'Archivo de obras nuevas, reformas integrales y bocetos de Arquitecto Mazzola. Fotografías, dibujos y comparativas de antes y después.' } },
  ...projects.map(project => ({
    path: 'proyectos/' + project.slug, title: project.title + ' | Arquitecto Mazzola',
    data: { project }, loadComponent: () => import('./pages/detail/detail.page').then(m => m.DetailPage)
  })),
  ...Object.entries({
    Nosotros: 'Conoce a Carlos Mazzola, arquitecto y director del estudio en Fuengirola, y descubre cómo trabajamos con los dibujos y las imágenes de cada proyecto.',
    Servicios: 'Proyectos de obra nueva, reformas, rehabilitación, dirección de obra, informes técnicos y tasaciones en Málaga.',
    Contacto: 'Contacta con Arquitecto Mazzola en Fuengirola por teléfono, correo electrónico o WhatsApp para hablar de tu proyecto.'
  }).map(([title, description]) => ({
    path: title.toLowerCase(), title: title + ' | Arquitecto Mazzola', loadComponent: studio,
    data: { description }
  })),
  ...legalPages.map(page => ({
    path: page.path, title: page.title + ' | Arquitecto Mazzola', data: page,
    loadComponent: () => import('./pages/legal/legal.page').then(m => m.LegalPage)
  })),
  { path: 'estudio', redirectTo: 'nosotros', pathMatch: 'full' },
  { path: 'quienes-somos', redirectTo: 'nosotros', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
