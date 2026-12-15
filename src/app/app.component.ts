import { Component, inject } from '@angular/core';
import { DOCUMENT, Location } from '@angular/common';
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
  private document = inject(DOCUMENT);
  skipUrl = '/#contenido';
  home = !inject(Location).path().split(/[?#]/)[0];

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const page = this.router.routerState.snapshot.root.firstChild;
      this.home = page?.routeConfig?.path === '';
      this.skipUrl = event.urlAfterRedirects.split('#')[0] + '#contenido';
      const route = event.urlAfterRedirects.split(/[?#]/)[0];
      let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = this.document.createElement('link');
        canonical.rel = 'canonical';
        this.document.head.appendChild(canonical);
      }
      // The public host serves the prerendered pages at their directory URLs.
      const url = new URL(route.endsWith('/') ? route : route + '/', 'https://arquitectomazzola.net').href;
      canonical.href = url;
      this.meta.updateTag({property:'og:url', content:url});
      this.meta.updateTag({property:'og:type', content:'website'});
      this.meta.updateTag({property:'og:locale', content:'es_ES'});
      this.meta.updateTag({property:'og:site_name', content:'Arquitecto Mazzola'});
      const project = page?.data['project'];
      const description = project?.description ?? page?.data['description'] ??
        'Arquitecto Mazzola, estudio en Fuengirola. Obra nueva, reformas y dirección de obra en Málaga y la Costa del Sol.';
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:title', content: page?.title ?? 'Arquitecto Mazzola' });
      const path = route === '/nosotros' ? '/images/portrait.jpg' : photo(project ?? projects[0]);
      const image = typeof window === 'undefined' ? path : new URL(path, window.location.origin).href;
      this.meta.updateTag({ property: 'og:image', content: image });
    });
  }
}
