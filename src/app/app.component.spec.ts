import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { artwork, caption, enhanced, photo, projects, variants } from './catalog';
import { routes } from './app.routes';

describe('Arquitecto Mazzola', () => {
  it('renders the studio identity and contact links', () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('.brand')?.textContent).toContain('Arquitecto Mazzola');
    expect(root.querySelector('a[href^="tel:"]')).toBeTruthy();
    const footerLinks = root.querySelectorAll<HTMLAnchorElement>('footer nav a');
    expect(Array.from(footerLinks, link => link.pathname)).toEqual([
      '/', '/proyectos', '/nosotros', '/servicios', '/contacto'
    ]);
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
