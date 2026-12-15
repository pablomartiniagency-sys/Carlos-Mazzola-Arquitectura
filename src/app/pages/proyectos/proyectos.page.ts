import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { projects } from '../../catalog';
import { WorkComponent } from '../../components/work.component';

@Component({
  selector: 'app-proyectos',
  imports: [WorkComponent],
  templateUrl: './proyectos.page.html',
  styleUrl: './proyectos.page.css'
})
export class ProyectosPage {
  categories = ['Todos', 'Obra nueva', 'Reforma integral', 'Bocetos'];
  private location = inject(Location);
  private get savedCategory() {
    const category = (this.location.getState() as {category?: string} | null)?.category;
    return category && this.categories.includes(category) ? category : 'Todos';
  }
  active = this.savedCategory;

  select(category: string) {
    this.active = category;
    // Keep the filter on this history entry, alongside Angular's scroll restoration ID.
    const state = this.location.getState() as object;
    this.location.replaceState(this.location.path(true), '', { ...state, category });
  }
  get results() {
    return projects.filter(p => this.active === 'Todos' || p.category === this.active);
  }
}
