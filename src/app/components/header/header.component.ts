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
  closeMenu(): void {
    this.open = false;
  }
  onBlur(event: FocusEvent, bar: HTMLElement) {
    if (event.relatedTarget instanceof Node && !bar.contains(event.relatedTarget)) this.closeMenu();
  }
  @HostListener('document:keydown.escape')
  dismiss() {
    if (this.open) {
      this.closeMenu();
      this.toggle.nativeElement.focus();
    }
  }
}
