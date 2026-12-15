import { Component } from '@angular/core';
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
  active = 'Todos';
  get results() {
    return projects.filter(p => this.active === 'Todos' || p.category === this.active);
  }
}
