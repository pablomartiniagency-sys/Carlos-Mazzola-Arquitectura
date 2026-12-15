import { afterNextRender, Component, DestroyRef, ElementRef, inject, NgZone, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { backToTop } from '../../back-to-top';
import { projects, Project, artwork, variants, caption } from '../../catalog';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.css','./book.css']
})
export class HomePage {
  slides = [projects[0], projects[2], projects[4]];
  // The oblique render (1) follows the viewpoint of the El Paraíso study (5).
  selected = [projects[4], { ...projects[1], cover:1 }, projects[6], projects[3], projects[0]];
  artwork = artwork;
  variants = variants;
  caption = caption;
  index = 0;
  get current() { return this.slides[this.index]; }
  private root: HTMLElement = inject(ElementRef).nativeElement;
  private zone = inject(NgZone);
  private destroy = inject(DestroyRef);
  private readonly about = viewChild.required<ElementRef<HTMLElement>>('about');
  readonly pastBook = signal(false);
  private changeSlide?: (previous: number, step: number) => void;

  hero(project: Project, size: number) {
    return '/portadas/' + project.slug + '-' + size + '.webp';
  }

  move(step: number) {
    const previous = this.index;
    this.index = (previous + step + this.slides.length) % this.slides.length;
    this.changeSlide?.(previous, step);
  }

  jumpFromBook() {
    const section = this.about().nativeElement;
    if (this.pastBook()) {
      backToTop(section.ownerDocument);
      return;
    }
    section.focus({preventScroll: true});
    section.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  constructor() {
    let disposed = false;
    this.destroy.onDestroy(() => { disposed = true; });
    afterNextRender(() => this.zone.runOutsideAngular(async () => {
      // On tall screens the last edge of the notebook can remain visible above the footer.
      const observer = new IntersectionObserver(([entry]) => this.pastBook.set(entry.isIntersecting));
      observer.observe(this.about().nativeElement);
      this.destroy.onDestroy(() => observer.disconnect());
      const { animateHome } = await import('./motion');
      if (disposed) return;
      const motion = animateHome(this.root);
      this.changeSlide = (previous, step) => motion.switchPhoto(previous, this.index, step);
      this.destroy.onDestroy(motion.dispose);
    }));
  }
}
