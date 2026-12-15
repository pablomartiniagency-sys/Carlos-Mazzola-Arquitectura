import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { projects } from './catalog';
import { routes } from './app.routes';

describe('Arquitecto Mazzola', () => {
  it('renders the studio identity and contact links', () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('.brand')?.textContent).toContain('Arquitecto Mazzola');
    expect(root.querySelector('a[href^="tel:"]')).toBeTruthy();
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
});
