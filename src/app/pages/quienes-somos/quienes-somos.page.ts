import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-studio',
  imports: [RouterLink],
  templateUrl: './quienes-somos.page.html',
  styleUrl: './quienes-somos.page.css'
})
export class QuienesSomosPage {
  view = inject(ActivatedRoute).snapshot.routeConfig?.path;
  services = [
    ['Obra nueva', 'Estudio de la parcela, orientación y necesidades de la vivienda. Desarrollo del proyecto de arquitectura desde el primer croquis.'],
    ['Reformas y rehabilitación', 'Análisis del edificio existente y propuestas para adaptar la distribución, la iluminación y los espacios exteriores.'],
    ['Dirección de obra', 'Seguimiento de la ejecución y coordinación con técnicos y profesionales durante la construcción.'],
    ['Informes y certificados', 'Inspecciones técnicas de edificios, informes, certificados y tasaciones de inmuebles.']
  ];
}
