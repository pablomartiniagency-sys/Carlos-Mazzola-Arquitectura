import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { studio } from '../../studio';

@Component({
  selector: 'app-studio',
  imports: [RouterLink],
  templateUrl: './quienes-somos.page.html',
  styleUrl: './quienes-somos.page.css'
})
export class QuienesSomosPage {
  readonly studio = studio;
  view = inject(ActivatedRoute).snapshot.routeConfig?.path;
  services = [
    {
      title: 'Obra nueva',
      text: 'Estudiamos la orientación, las vistas y los accesos de la parcela. A partir de tus necesidades, pasamos de los primeros croquis al proyecto de la vivienda.',
      example: 'La Sierrezuela', slug: 'la-sierrezuela'
    },
    {
      title: 'Reformas y rehabilitación',
      text: 'Partimos de la distribución actual y de cómo usas la casa. Estudiamos qué espacios conectar, dónde ganar luz y cómo abrir las estancias al exterior.',
      example: 'Elviria', slug: 'elviria'
    },
    {
      title: 'Dirección de obra',
      text: 'Seguimos la ejecución en obra, coordinamos las decisiones con los técnicos y la empresa constructora y comprobamos que los trabajos se ajusten al proyecto.'
    },
    {
      title: 'Informes y certificados',
      text: 'Realizamos inspecciones técnicas de edificios, informes, certificados y tasaciones. Cuéntanos qué trámite necesitas hacer y en qué municipio se encuentra el inmueble.'
    }
  ];
}
