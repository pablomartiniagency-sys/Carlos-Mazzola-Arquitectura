import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { photo, Project, projects } from '../../catalog';

@Component({
  selector: 'app-detail',
  imports: [RouterLink],
  templateUrl: './detail.page.html',
  styleUrl: './detail.page.css'
})
export class DetailPage {
  @ViewChild('viewer') viewer!: ElementRef<HTMLDialogElement>;
  project: Project = inject(ActivatedRoute).snapshot.data['project'];
  next = projects[(projects.indexOf(this.project) + 1) % projects.length];
  photo = photo;
  position = 50;
  slide = this.project.cover;

  show(number: number) {
    this.slide = number;
    this.viewer.nativeElement.showModal();
  }
  move(direction: number) {
    const total = this.project.labels.length;
    this.slide = (this.slide - 1 + direction + total) % total + 1;
  }
}
