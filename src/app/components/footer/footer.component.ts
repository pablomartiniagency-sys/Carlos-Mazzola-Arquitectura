import { Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterModule } from '@angular/router';
import { legalPages, studio } from '../../studio';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  private readonly document = inject(DOCUMENT);
  readonly studio = studio;
  readonly legalPages = legalPages;
  currentYear = new Date().getFullYear();

  backToTop() {
    this.document.querySelector<HTMLElement>('header .brand')?.focus({preventScroll: true});
    this.document.defaultView?.scrollTo(0, 0);
  }
}
