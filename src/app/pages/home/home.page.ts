import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects, photo } from '../../catalog';
import { WorkComponent } from '../../components/work.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, WorkComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css'
})
export class HomePage {
  photo = photo;
  slides = [projects[0], projects[2], projects[4]];
  selected = projects.slice(0, 4);
  index = 0;
  get current() { return this.slides[this.index]; }
  move(step: number) {
    this.index = (this.index + step + this.slides.length) % this.slides.length;
  }
}
