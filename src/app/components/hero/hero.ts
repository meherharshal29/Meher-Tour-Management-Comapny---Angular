import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
    this.planJourney.emit({
      route: this.routeQuery,
      groupSize: this.groupSize,
      serviceType: this.serviceType
    });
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