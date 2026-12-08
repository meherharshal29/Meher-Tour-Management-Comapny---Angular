import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface QuickQuotePayload {
  route: string;
  groupSize: string;
  serviceType: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  private readonly router = inject(Router);

  @Input() heroImageUrl =
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';

  selectedCategoryId = 'urbania';
  routeQuery = '';
  groupSize = '10-17 Pax';
  serviceType = 'Fleet + Hotels';

  readonly quickRoutes = [
    { id: 'ujjain', label: 'Ujjain & Omkareshwar', query: 'Ujjain & Omkareshwar' },
    { id: 'pachmarhi', label: 'Pachmarhi', query: 'Pachmarhi' },
    { id: 'tadoba', label: 'Tadoba Safari', query: 'Tadoba Safari' }
  ];

  readonly categories = [
    { id: 'urbania', label: 'Urbania', icon: 'bi bi-bus-front-fill', tone: 'teal' },
    { id: '26-seater', label: '26-Seater', icon: 'bi bi-bus-front', tone: 'gold' },
    { id: 'family-muv', label: 'Family MUV', icon: 'bi bi-car-front-fill', tone: 'green' },
    { id: 'pilgrimage', label: 'Pilgrimage', icon: 'bi bi-buildings-fill', tone: 'gold' },
    { id: 'safari', label: 'Safari', icon: 'bi bi-tree-fill', tone: 'green' }
  ];

  @Output() planJourney = new EventEmitter<QuickQuotePayload>();
  @Output() categoryChange = new EventEmitter<string>();

  emitPlan(): void {
    const payload: QuickQuotePayload = {
      route: this.routeQuery.trim(),
      groupSize: this.groupSize,
      serviceType: this.serviceType
    };

    this.planJourney.emit(payload);

    const queryParams: Record<string, string> = {};
    if (payload.route) {
      queryParams['route'] = payload.route;
    }
    if (payload.groupSize) {
      queryParams['groupSize'] = payload.groupSize;
    }
    if (payload.serviceType) {
      queryParams['serviceType'] = payload.serviceType;
    }

    this.router.navigate(['/planner'], { queryParams });
  }

  selectQuickRoute(query: string): void {
    this.routeQuery = query;
    this.emitPlan();
  }

  selectCategory(categoryId: string): void {
    this.selectedCategoryId = categoryId;
    this.categoryChange.emit(categoryId);
  }

  submitDesktopQuote(): void {
    this.emitPlan();
  }
}