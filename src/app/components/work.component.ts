import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { artwork, enhanced, Project, variants } from '../catalog';

@Component({
  selector: 'app-work',
  imports: [RouterLink],
  template: `
    <a class="work" [routerLink]="['/proyectos', project.slug]">
      <div class="frame" [class.drawing]="project.category === 'Bocetos'">
        <img [src]="artwork(project)" [attr.srcset]="variants(project)" sizes="(max-width:760px) 90vw, min(44vw,720px)"
             [alt]="project.labels[project.cover - 1]" loading="lazy">
      </div>
      <div class="row"><h2>{{project.title}}</h2><span class="arrow" aria-hidden="true">↗</span></div>
      <p class="label">{{project.category}}{{project.labels[project.cover - 1].startsWith('Render') ? ' · Render' : ''}}{{enhanced(project) ? ' · Recreación con IA' : ''}}</p>
    </a>`
})
export class WorkComponent {
  @Input({ required: true }) project!: Project;
  artwork = artwork;
  enhanced = enhanced;
  variants = variants;
}
