import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

export type MobileNavTab = 'home' | 'fleet' | 'packages' | 'planner' | 'about';

export interface FooterNavTab {
  id: MobileNavTab;
  label: string;
  icon: string;
  route: string;
  exact: boolean;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer implements OnInit {
  private readonly router = inject(Router);

  @Input() activeTab: MobileNavTab = 'home';
  @Output() tabChange = new EventEmitter<MobileNavTab>();

  readonly tabs: FooterNavTab[] = [
    { id: 'home', label: 'Home', icon: 'bi bi-house-door-fill', route: '/', exact: true },
    { id: 'fleet', label: 'Fleet', icon: 'bi bi-bus-front', route: '/fleet', exact: false },
    { id: 'packages', label: 'Packages', icon: 'bi bi-briefcase', route: '/packages', exact: false },
    { id: 'planner', label: 'Planner', icon: 'bi bi-calendar2-plus', route: '/planner', exact: false },
    { id: 'about', label: 'About', icon: 'bi bi-person-badge', route: '/about', exact: false },
  ];

  ngOnInit(): void {
    this.syncActiveTabFromUrl(this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.syncActiveTabFromUrl(event.urlAfterRedirects);
      });
  }

  selectTab(tab: FooterNavTab): void {
    this.activeTab = tab.id;
    this.tabChange.emit(tab.id);
  }

  private syncActiveTabFromUrl(url: string): void {
    const cleanPath = url.split('?')[0].split('#')[0];

    if (cleanPath.startsWith('/fleet')) {
      this.activeTab = 'fleet';
    } else if (cleanPath.startsWith('/packages')) {
      this.activeTab = 'packages';
    } else if (cleanPath.startsWith('/planner')) {
      this.activeTab = 'planner';
    } else if (cleanPath.startsWith('/about')) {
      this.activeTab = 'about';
    } else {
      this.activeTab = 'home';
    }
  }
}