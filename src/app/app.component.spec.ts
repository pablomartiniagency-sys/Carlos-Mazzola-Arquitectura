import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { artwork, caption, enhanced, photo, projects, variants } from './catalog';
import { routes } from './app.routes';
import { Location } from '@angular/common';
import { ProyectosPage } from './pages/proyectos/proyectos.page';
import { DetailPage } from './pages/detail/detail.page';

describe('Arquitecto Mazzola', () => {
  for (const menuOpen of [false, true]) {
    it('returns from Contacto to the home page via the logo with the menu ' + (menuOpen ? 'open' : 'closed'), async () => {
      TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
      const fixture = TestBed.createComponent(AppComponent);
      const router = TestBed.inject(Router);
      const root: HTMLElement = fixture.nativeElement;
      fixture.detectChanges();
      await router.navigateByUrl('/contacto');
      fixture.detectChanges();
      expect(root.querySelector('main h1')?.textContent).toContain('Cuéntame tu proyecto');
      const toggle = root.querySelector<HTMLButtonElement>('header .toggle')!;
      if (menuOpen) toggle.click();
      fixture.detectChanges();
      expect(toggle.getAttribute('aria-expanded')).toBe(String(menuOpen));
      const logo = root.querySelector<HTMLAnchorElement>('header .brand')!;
      expect(logo.pathname).toBe('/');
      logo.querySelector('svg')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      await fixture.whenStable();
      fixture.detectChanges();
      expect(router.url).toBe('/');
      expect(root.querySelector('main h1')?.textContent).toContain('Costa del Sol');
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
    });
  }

  it('skips the notebook, returns straight to the header and resets the shortcut', async () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    const root: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    const shortcut = root.querySelector<HTMLButtonElement>('.skip-book')!;
    const about = root.querySelector<HTMLElement>('.about')!;
    const waitForLabel = async (label: string) => {
      for (let frame = 0; frame < 30 && shortcut.textContent?.trim() !== label; frame++) {
        await new Promise(requestAnimationFrame);
        fixture.detectChanges();
      }
      expect(shortcut.textContent?.trim()).toBe(label);
    };
    expect(shortcut.textContent?.trim()).toBe('Saltar cuaderno ↓');
    shortcut.click();
    expect(document.activeElement).toBe(about);
    await waitForLabel('Volver al inicio ↑');
    expect(window.scrollY).toBeGreaterThan(0);
    shortcut.click();
    expect(window.scrollY).toBe(0);
    expect(document.activeElement).toBe(root.querySelector('header .brand'));
    await waitForLabel('Saltar cuaderno ↓');

    // Reproduce a tall viewport where the footer and the tail of the book fit together.
    about.style.cssText = 'height:65vh; padding:0; overflow:hidden';
    root.querySelector<HTMLElement>('footer')!.style.cssText = 'height:25vh; overflow:hidden';
    window.scrollTo(0, document.documentElement.scrollHeight);
    await waitForLabel('Volver al inicio ↑');
    expect(about.getBoundingClientRect().top).toBeGreaterThan(0);
    shortcut.click();
    expect(window.scrollY).toBe(0);
    await waitForLabel('Saltar cuaderno ↓');
  });

  it('renders the studio identity and contact links', () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('.brand')?.textContent).toContain('Arquitecto Mazzola');
    expect(root.querySelector('a[href^="tel:"]')).toBeTruthy();
    const footerLinks = root.querySelectorAll<HTMLAnchorElement>('footer nav[aria-label="Pie de página"] a');
    expect(Array.from(footerLinks, link => link.pathname)).toEqual([
      '/', '/proyectos', '/nosotros', '/servicios', '/contacto'
    ]);
    const information = root.querySelectorAll<HTMLAnchorElement>('footer nav[aria-label="Información legal"] a');
    expect(Array.from(information, link => link.pathname + link.hash)).toEqual([
      '/aviso-legal', '/privacidad', '/cookies', '/nosotros#imagenes'
    ]);
    expect(root.querySelector('footer address')?.textContent).toContain('Alcalá Galiano, 46');
    const brand = root.querySelector<HTMLElement>('header .brand')!;
    const scroll: jasmine.Spy = spyOn(window, 'scrollTo');
    root.querySelector<HTMLButtonElement>('footer button')!.click();
    expect(document.activeElement).toBe(brand);
    expect(scroll).toHaveBeenCalledWith({top: 0, left: 0, behavior: 'instant'});
  });

  it('maps every archive entry to a unique static route and valid photos', () => {
    expect(new Set(projects.map(p => p.slug)).size).toBe(projects.length);
    for (const project of projects) {
      expect(routes.some(r => r.path === 'proyectos/' + project.slug)).toBeTrue();
      for (const index of [project.cover, ...(project.comparison ?? [])]) {
        expect(project.labels[index - 1]).toBeTruthy();
      }
    }
  });

  it('restores a filter when returning to its history entry without losing the navigation ID', () => {
    let state: object = {navigationId: 7};
    const location = {
      path: () => '/proyectos',
      getState: () => state,
      replaceState: (_path: string, _query: string, updated: object) => state = updated
    };
    TestBed.configureTestingModule({providers: [{provide:Location, useValue:location}]});
    const open = () => TestBed.runInInjectionContext(() => new ProyectosPage());
    const page = open();
    expect(page.results.length).toBe(projects.length);
    page.select('Bocetos');
    expect(state).toEqual({navigationId:7, category:'Bocetos'});
    expect(open().results).toEqual(projects.filter(p => p.category === 'Bocetos'));
    state = {navigationId:8};
    expect(open().active).toBe('Todos');
  });

  it('wraps through the gallery without carrying an original override to other views', () => {
    const project = projects[0];
    TestBed.configureTestingModule({providers: [{provide:ActivatedRoute, useValue:{snapshot:{data:{project}}}}]});
    const page = TestBed.runInInjectionContext(() => new DetailPage());
    page.original = true;
    page.move(-1);
    expect(page.slide).toBe(project.labels.length);
    expect(page.original).toBeFalse();
    page.move(1);
    expect(page.slide).toBe(1);
  });

  it('keeps archive views and studies intact and discloses every reconstruction', () => {
    for (const project of projects) {
      project.labels.forEach((label,i) => {
        const n = i + 1;
        if (project.category === 'Bocetos' || /antes|croquis|en obra/i.test(label)) {
          expect(artwork(project,n)).toBe(photo(project,n));
        }
        if (enhanced(project,n)) {
          expect(caption(project,n)).toContain('Recreación con IA');
          expect(variants(project,n)?.split(', ').length).toBe(3);
          expect(artwork(project,n)).toContain('-1920.webp');
        } else {
          expect(variants(project,n)).toBeNull();
        }
      });
    }
  });
});
