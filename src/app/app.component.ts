import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { photo, projects } from './catalog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private router = inject(Router);
  private meta = inject(Meta);
  home = true;

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const page = this.router.routerState.snapshot.root.firstChild;
      this.home = page?.routeConfig?.path === '';
      const project = page?.data['project'];
      const description = project?.description ?? page?.data['description'] ??
        'Arquitecto Mazzola, estudio en Fuengirola. Obra nueva, reformas y dirección de obra en Málaga y la Costa del Sol.';
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:title', content: page?.title ?? 'Arquitecto Mazzola' });
      const path = photo(project ?? projects[0]);
      const image = typeof window === 'undefined' ? path : new URL(path, window.location.origin).href;
      this.meta.updateTag({ property: 'og:image', content: image });
    });
  }
}
