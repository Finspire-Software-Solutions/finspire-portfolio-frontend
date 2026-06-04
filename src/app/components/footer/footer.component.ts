import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  activeModal: 'privacy' | 'terms' | null = null;

  openModal(type: 'privacy' | 'terms', event: Event): void {
    event.preventDefault();
    this.activeModal = type;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeModal(): void {
    this.activeModal = null;
    document.body.style.overflow = '';
  }
}
