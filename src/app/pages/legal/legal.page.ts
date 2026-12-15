import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { legalPages, studio } from '../../studio';

@Component({
  selector: 'app-legal',
  imports: [RouterLink],
  templateUrl: './legal.page.html',
  styleUrl: './legal.page.css'
})
export class LegalPage {
  readonly studio = studio;
  readonly pages = legalPages;
  readonly page = inject(ActivatedRoute).snapshot.data;
}
