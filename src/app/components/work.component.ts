import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, photo } from '../catalog';

@Component({
  selector: 'app-work',
  imports: [RouterLink],
  template: `
    <a class="work" [routerLink]="['/proyectos', project.slug]">
      <div class="frame" [class.drawing]="project.category === 'Bocetos'">
        <img [src]="photo(project)" [alt]="project.labels[project.cover - 1]" loading="lazy">
      </div>
      <div class="row"><h3>{{project.title}}</h3><span class="arrow" aria-hidden="true">↗</span></div>
      <p class="label">{{project.category}}{{project.labels[project.cover - 1].startsWith('Render') ? ' · Render' : ''}}</p>
    </a>`
})
export class WorkComponent {
  @Input({ required: true }) project!: Project;
  photo = photo;
}
