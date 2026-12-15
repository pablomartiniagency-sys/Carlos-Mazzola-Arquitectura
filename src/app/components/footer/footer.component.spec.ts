import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FooterComponent } from './footer.component';

describe('Footer layout', () => {
  it('keeps links inside the viewport and the wide layout compact', async () => {
    TestBed.configureTestingModule({ imports: [FooterComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();

    // Each iframe width exercises the actual media queries, including the global gutters.
    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;left:-3000px;height:1200px;border:none';
    document.body.append(frame);
    try {
      const doc = frame.contentDocument!;
      const sheets = Array.from(document.querySelectorAll('style,link[rel="stylesheet"]'));
      await Promise.all(sheets.map(style => new Promise<void>((resolve, reject) => {
        const copy = style.cloneNode(true) as HTMLElement;
        copy.onload = () => resolve();
        copy.onerror = () => reject(new Error('Could not load stylesheet'));
        doc.head.append(copy);
        if (style.tagName === 'STYLE') resolve();
      })));
      const footer = fixture.nativeElement.querySelector('footer').cloneNode(true) as HTMLElement;
      doc.body.append(footer);
      footer.getBoundingClientRect();
      await doc.fonts.ready;
      for (const width of [320, 390, 640, 641, 768, 1020, 1021, 1280, 1920, 2520]) {
        frame.width = String(width);
        const bounds = footer.getBoundingClientRect();
        const layout = footer.querySelector('.foot-top')!;
        const columns = doc.defaultView!.getComputedStyle(layout).gridTemplateColumns.split(' ');
        expect(columns.length).withContext(String(width)).toBe(width <= 1020 ? 2 : 4);
        expect(doc.documentElement.scrollWidth).withContext(String(width)).toBe(doc.documentElement.clientWidth);
        for (const item of Array.from(footer.querySelectorAll('a,button'))) {
          const box = item.getBoundingClientRect();
          expect(box.right).withContext(item.textContent ?? '').toBeLessThanOrEqual(bounds.right);
          expect(box.height).toBeGreaterThanOrEqual(24);
        }
        if (width === 2520) expect(bounds.height).toBeLessThan(320);
      }
    } finally {
      frame.remove();
    }
  });
});
