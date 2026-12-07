import { Component, EventEmitter, Input, Output } from '@angular/core';

export type AppSectionTab = 'home' | 'fleet' | 'packages' | 'planner';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  @Input() activeTab: AppSectionTab = 'home';
  @Input() phoneNumber = '9834996139';
  @Output() tabChange = new EventEmitter<AppSectionTab>();

  navigate(tab: AppSectionTab): void {
    this.tabChange.emit(tab);
  }

  openWhatsApp(): void {
    const msg = 'Namaste Meher Tours, I would like to enquire about a luxury vehicle or tour package.';
    window.open(`https://wa.me/91${this.phoneNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }
}