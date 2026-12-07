import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface HospitalityPillar {
  id: string;
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-logistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logistics.html',
  styleUrl: './logistics.scss'
})
export class LogisticsComponent {
  @Input() hotelImageUrl =
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';

  @Input() fleetArrivalImageUrl =
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80';

  @Input() pillars: HospitalityPillar[] = [
    {
      id: 'verified-hotels',
      icon: 'bi bi-building-check',
      title: 'Verified Partner Hotels & Resorts',
      description:
        'Handpicked 3-Star, 4-Star & Heritage stays checked for hygiene, safe parking & hospitality.'
    },
    {
      id: 'wedding-corporate',
      icon: 'bi bi-diagram-3-fill',
      title: 'Wedding & Corporate Fleet Desk',
      description:
        'Airport pickups, multi-vehicle convoys (Urbania • Crysta • Ertiga), and room check-in tracking.'
    },
    {
      id: 'single-invoice',
      icon: 'bi bi-receipt-cutoff',
      title: 'Single Consolidated Invoice',
      description:
        'Transparent all-inclusive billing for transport, tolls, rooms, and meal plans.'
    }
  ];

  @Output() planLogistics = new EventEmitter<void>();

  onPlanLogistics(): void {
    this.planLogistics.emit();
  }
}