import { Component, Inject, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

export type FleetFilterCategory = 'all' | 'urbania-travellers' | 'family-muv';

export interface FleetCatalogVehicle {
  id: string;
  category: Exclude<FleetFilterCategory, 'all'>;
  topBadge: string;
  name: string;
  seating: string;
  acLabel: string;
  luggageAndAc: string;
  description: string;
  fullDescription: string;
  highlights: string[];
  plannerVehicleLabel: string;
  imageUrl: string;
}

@Component({
  imports: [CommonModule],
  selector: 'app-fleet-page',
  styleUrl: './fleet-page.scss',
  templateUrl: './fleet-page.html',
})
export class FleetPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly isBrowser: boolean;

  readonly phoneNumber = '9834996139';
  activeFilter: FleetFilterCategory = 'all';
  selectedVehicle: FleetCatalogVehicle | null = null;

  readonly filterTabs: { id: FleetFilterCategory; label: string }[] = [
    { id: 'all', label: 'All Vehicles' },
    { id: 'urbania-travellers', label: 'Urbania & Travellers' },
    { id: 'family-muv', label: 'Kia Carens & Ertiga' },
  ];

  readonly vehicles: FleetCatalogVehicle[] = [
    {
      id: 'force-urbania',
      category: 'urbania-travellers',
      topBadge: 'Most Popular • VIP',
      name: 'Force Urbania (Luxury Executive Van)',
      seating: '13 / 17 Seater',
      acLabel: 'Full AC',
      luggageAndAc: '12+ Bags • Individual Roof AC',
      description:
        'Next-generation luxury travel van featuring aircraft-style reclining captain/pushback seats, panoramic sealed windows, and whisper-quiet suspension.',
      fullDescription:
        'Next-generation luxury travel van featuring aircraft-style reclining captain/pushback seats, panoramic sealed windows, reading lamps, USB charging ports, and whisper-quiet suspension.',
      highlights: [
        '13 & 17 Reclining Pushback Seats',
        'Individual AC Vents & Reading Lights',
        'Dedicated Rear Luggage Compartment',
        'Ideal for Outstation & VIP Delegations',
      ],
      plannerVehicleLabel: 'Force Urbania (13/17 Seater Luxury)',
      imageUrl:
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'force-traveller-26',
      category: 'urbania-travellers',
      topBadge: 'Large Group Coach',
      name: 'Force Traveller (26-Seater Coach)',
      seating: '26 Seater',
      acLabel: 'Full AC',
      luggageAndAc: 'Roof + Boot • Dual High-Output AC',
      description:
        'Spacious 26-seater mini-coach engineered for large joint families, pilgrimage yatras, corporate offsites, and wedding guest convoys.',
      fullDescription:
        'Spacious 26-seater mini-coach engineered for large joint families, pilgrimage yatras, corporate offsites, and wedding guest convoys with high-headroom aisle and dual compressor AC.',
      highlights: [
        '26 High-Back Cushioned Pushback Seats',
        'Dual High-Output Roof Air Conditioning',
        'Heavy-Duty Roof Carrier + Rear Boot',
        'Experienced Highway & Ghat Chauffeur',
      ],
      plannerVehicleLabel: 'Force Traveller (26 Seater)',
      imageUrl:
        'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'kia-carens-ertiga',
      category: 'family-muv',
      topBadge: 'Family Favorite',
      name: 'Kia Carens / Maruti Ertiga (7-Seater)',
      seating: '6 / 7 Seater',
      acLabel: 'Roof AC',
      luggageAndAc: '4–5 Bags • 2nd & 3rd Row AC',
      description:
        'Smooth 3-row family MUV ideal for weekend hill station trips, Tadoba jungle safaris, temple visits, and Nagpur airport pickups.',
      fullDescription:
        'Smooth 3-row family MUV ideal for weekend hill station trips, Tadoba jungle safaris, temple visits, and Nagpur airport pickups with dedicated rear roof AC vents.',
      highlights: [
        'Comfortable 3-Row Seating for 6–7 Guests',
        '2nd & 3rd Row Roof-Mounted AC Vents',
        'Clean, Sanitized Interiors Before Every Trip',
        'Best Value for Family Outstation Tours',
      ],
      plannerVehicleLabel: 'Kia Carens (6/7 Seater)',
      imageUrl:
        'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'innova-crysta',
      category: 'family-muv',
      topBadge: 'Executive MUV',
      name: 'Toyota Innova Crysta (7-Seater)',
      seating: '6 / 7 Seater',
      acLabel: 'Climate Control',
      luggageAndAc: '5 Bags • Captain Seats Available',
      description:
        'Benchmark highway cruiser built for effortless long-distance comfort across Madhya Pradesh, Maharashtra, and pan-India routes.',
      fullDescription:
        'Benchmark highway cruiser built for effortless long-distance comfort across Madhya Pradesh, Maharashtra, and pan-India routes with plush captain seat configuration.',
      highlights: [
        'Plush Captain Seats & Automatic Climate Control',
        'Superior Highway Ride Quality on Long Routes',
        'GPS-Tracked & Uniformed Background-Verified Driver',
        '24/7 Concierge Trip Monitoring',
      ],
      plannerVehicleLabel: 'Toyota Innova Crysta (7 Seater)',
      imageUrl:
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    const vehicleId = this.route.snapshot.paramMap.get('id');
    if (vehicleId) {
      const match = this.vehicles.find((v) => v.id === vehicleId);
      if (match) {
        this.selectedVehicle = match;
      }
    }
  }

  get filteredVehicles(): FleetCatalogVehicle[] {
    if (this.activeFilter === 'all') {
      return this.vehicles;
    }
    return this.vehicles.filter((v) => v.category === this.activeFilter);
  }

  setFilter(filter: FleetFilterCategory): void {
    this.activeFilter = filter;
  }

  openSpecs(vehicle: FleetCatalogVehicle): void {
    this.selectedVehicle = vehicle;
  }

  closeSpecs(): void {
    this.selectedVehicle = null;
  }

  bookOnWhatsApp(vehicle: FleetCatalogVehicle): void {
    if (!this.isBrowser) {
      return;
    }
    const text = `Namaste Meher Tours, I want to book / check availability for ${vehicle.name} (${vehicle.seating}).`;
    window.open(
      `https://wa.me/91${this.phoneNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    );
  }

  customizeInPlanner(vehicle: FleetCatalogVehicle): void {
    this.selectedVehicle = null;
    this.router.navigate(['/planner'], {
      queryParams: { vehicle: vehicle.plannerVehicleLabel },
    });
  }
}