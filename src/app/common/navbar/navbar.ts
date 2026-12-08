import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, EventEmitter, Inject, Input, OnInit, Output, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

export type AppSectionTab = 'home' | 'fleet' | 'packages' | 'planner';

export interface NavbarLinkItem {
  id: AppSectionTab;
  label: string;
  route: string;
  exact: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly isBrowser: boolean;

  @Input() brandTitle = 'Meher Tours';
  @Input() subtitle = 'Nagpur • Pan-India Concierge';
  @Input() activeTab: AppSectionTab = 'home';
  @Input() phoneNumber = '9834996139';
  @Input() whatsappMessage =
    'Namaste Meher Tours, I would like to enquire about a luxury vehicle or tour package.';

  @Output() tabChange = new EventEmitter<AppSectionTab>();

  readonly navItems: NavbarLinkItem[] = [
    { id: 'home', label: 'Home', route: '/', exact: true },
    { id: 'fleet', label: 'Signature Fleet', route: '/fleet', exact: false },
    { id: 'packages', label: 'Curated Packages', route: '/packages', exact: false },
    { id: 'planner', label: 'Trip Planner', route: '/planner', exact: false }
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  get cleanPhoneNumber(): string {
    return this.phoneNumber.replace(/\D/g, '');
  }

  ngOnInit(): void {
    this.syncTabFromUrl(this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.syncTabFromUrl(event.urlAfterRedirects);
      });
  }

  navigate(tab: AppSectionTab): void {
    this.activeTab = tab;
    this.tabChange.emit(tab);
  }

  openWhatsApp(): void {
    if (!this.isBrowser) {
      return;
    }
    const waUrl = `https://wa.me/91${this.cleanPhoneNumber}?text=${encodeURIComponent(
      this.whatsappMessage
    )}`;
    window.open(waUrl, '_blank', 'noopener');
  }

  private syncTabFromUrl(url: string): void {
    const cleanPath = url.split('?')[0].split('#')[0];

    if (cleanPath.startsWith('/fleet')) {
      this.activeTab = 'fleet';
    } else if (cleanPath.startsWith('/packages')) {
      this.activeTab = 'packages';
    } else if (cleanPath.startsWith('/planner')) {
      this.activeTab = 'planner';
    } else {
      this.activeTab = 'home';
    }
  }
}