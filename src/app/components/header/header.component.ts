import { Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() overlay = false;
  @ViewChild('toggle') toggle!: ElementRef<HTMLButtonElement>;
  open = false;
  onBlur(event: FocusEvent, bar: HTMLElement) {
    if (event.relatedTarget instanceof Node && !bar.contains(event.relatedTarget)) this.open = false;
  }
  @HostListener('document:keydown.escape')
  dismiss() {
    if (this.open) {
      this.open = false;
      this.toggle.nativeElement.focus();
    }
  }
}
