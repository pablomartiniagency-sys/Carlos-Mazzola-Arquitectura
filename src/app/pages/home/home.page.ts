import { afterNextRender, Component, DestroyRef, ElementRef, inject, NgZone } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects, photo, Project } from '../../catalog';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.css','./book.css']
})
export class HomePage {
  photo = photo;
  slides = [projects[0], projects[2], projects[4]];
  selected = [projects[1], projects[6], projects[3], projects[0]];
  index = 0;
  get current() { return this.slides[this.index]; }
  private root: HTMLElement = inject(ElementRef).nativeElement;
  private zone = inject(NgZone);
  private destroy = inject(DestroyRef);
  private changeSlide?: (previous: number, step: number) => void;

  hero(project: Project, size: number) {
    return '/portadas/' + project.slug + '-' + size + '.webp';
  }

  move(step: number) {
    const previous = this.index;
    this.index = (previous + step + this.slides.length) % this.slides.length;
    this.changeSlide?.(previous, step);
  }

  constructor() {
    let disposed = false;
    this.destroy.onDestroy(() => { disposed = true; });
    afterNextRender(() => this.zone.runOutsideAngular(async () => {
      const { animateHome } = await import('./motion');
      if (disposed) return;
      const motion = animateHome(this.root);
      this.changeSlide = (previous, step) => motion.switchPhoto(previous, this.index, step);
      this.destroy.onDestroy(motion.dispose);
    }));
  }
}
