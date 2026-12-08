import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  PLATFORM_ID,
  ViewChild,
  inject
} from '@angular/core';
import { CommonModule, Location, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

export type FleetFilterCategory = 'all' | 'urbania' | '26-seater' | 'family-muv';

export interface FleetVehicleItem {
  id: string;
  category: Exclude<FleetFilterCategory, 'all'>;
  badge: string;
  topBadge?: string;
  name: string;
  seating: string;
  acLabel: string;
  luggageAndAc?: string;
  highlights: string;
  modalHighlights?: string[];
  description: string;
  fullDescription?: string;
  plannerVehicleLabel?: string;
  imageUrl: string;
}

@Component({
  selector: 'app-fleet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fleet.html',
  styleUrl: './fleet.scss'
})
export class FleetComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly isBrowser: boolean;

  @ViewChild('fleetTrack') fleetTrack?: ElementRef<HTMLDivElement>;

  @Input() autoSlideIntervalMs = 3800;
  @Input() phoneNumber = '9834996139';

  @Input() set selectedCategory(value: string) {
    if (value === 'urbania' || value === '26-seater' || value === 'family-muv') {
      this.activeFilter = value;
    } else {
      this.activeFilter = 'all';
    }
    this.goToSlide(0, false);
  }

  activeFilter: FleetFilterCategory = 'all';
  activeSlideIndex = 0;
  selectedVehicle: FleetVehicleItem | null = null;

  @Input() vehicles: FleetVehicleItem[] = [
    {
      id: 'force-urbania',
      category: 'urbania',
      badge: 'Most Popular • VIP',
      topBadge: 'Most Popular • VIP',
      name: 'Force Urbania (Luxury Executive Van)',
      seating: '13 / 17 Seater',
      acLabel: 'Dual Cabin AC',
      luggageAndAc: '12+ Bags • Individual Roof AC',
      highlights: 'Recliner Captain Seats • Panoramic Windows',
      modalHighlights: [
        '13 & 17 Reclining Pushback Seats',
        'Individual AC Vents & Reading Lights',
        'Dedicated Rear Luggage Compartment',
        'Ideal for Outstation & VIP Delegations'
      ],
      description:
        'Next-generation luxury travel van featuring aircraft-style reclining captain/pushback seats, panoramic sealed windows, reading lamps, USB charging ports, and whisper-quiet suspension.',
      fullDescription:
        'Next-generation luxury travel van featuring aircraft-style reclining captain/pushback seats, panoramic sealed windows, reading lamps, USB charging ports, and whisper-quiet suspension.',
      plannerVehicleLabel: 'Force Urbania (13/17 Seater Luxury)',
      imageUrl:
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'traveller-26',
      category: '26-seater',
      badge: 'Large Group Coach',
      topBadge: 'Large Group Coach',
      name: 'Force Traveller (26-Seater Coach)',
      seating: '26 Seater',
      acLabel: 'Full AC',
      luggageAndAc: 'Roof + Boot • Dual High-Output AC',
      highlights: 'Roof + Boot • Dual High-Output AC',
      modalHighlights: [
        '26 High-Back Cushioned Pushback Seats',
        'Dual High-Output Roof Air Conditioning',
        'Heavy-Duty Roof Carrier + Rear Boot',
        'Experienced Highway & Ghat Chauffeur'
      ],
      description:
        'Spacious 26-seater mini-coach engineered for large joint families, pilgrimage yatras, corporate offsites, and wedding guest convoys.',
      fullDescription:
        'Spacious 26-seater mini-coach engineered for large joint families, pilgrimage yatras, corporate offsites, and wedding guest convoys with high-headroom aisle and dual compressor AC.',
      plannerVehicleLabel: 'Force Traveller (26 Seater)',
      imageUrl:
        'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'kia-carens-muv',
      category: 'family-muv',
      badge: 'Premium Family MUV',
      topBadge: 'Family Favorite',
      name: 'Kia Carens / Maruti Ertiga (7-Seater)',
      seating: '6 / 7 Seater',
      acLabel: 'Roof AC',
      luggageAndAc: '4–5 Bags • 2nd & 3rd Row AC',
      highlights: 'Plush Leather • Highway Comfort',
      modalHighlights: [
        'Comfortable 3-Row Seating for 6–7 Guests',
        '2nd & 3rd Row Roof-Mounted AC Vents',
        'Clean, Sanitized Interiors Before Every Trip',
        'Best Value for Family Outstation Tours'
      ],
      description:
        'Smooth 3-row family MUV ideal for weekend hill station trips, Tadoba jungle safaris, temple visits, and Nagpur airport pickups.',
      fullDescription:
        'Smooth 3-row family MUV ideal for weekend hill station trips, Tadoba jungle safaris, temple visits, and Nagpur airport pickups with dedicated rear roof AC vents.',
      plannerVehicleLabel: 'Kia Carens (6/7 Seater)',
      imageUrl:
        'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80'
    }
  ];

  @Output() bookVehicle = new EventEmitter<FleetVehicleItem>();
  @Output() viewSpecs = new EventEmitter<FleetVehicleItem>();
  @Output() viewAll = new EventEmitter<void>();

  private timerId: ReturnType<typeof setInterval> | null = null;
  private resumeTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private routeSub?: Subscription;
  private isPaused = false;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  get cleanPhoneNumber(): string {
    return this.phoneNumber.replace(/\D/g, '');
  }

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe((params) => {
      const vehicleId = params.get('id');
      if (vehicleId) {
        const match = this.findVehicleById(vehicleId);
        if (match) {
          this.selectedVehicle = match;
          this.toggleBodyScroll(true);
        }
      } else {
        this.selectedVehicle = null;
        this.toggleBodyScroll(false);
      }
    });
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.startAutoSlide();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
    this.routeSub?.unsubscribe();
    this.toggleBodyScroll(false);
    if (this.resumeTimeoutId !== null) {
      clearTimeout(this.resumeTimeoutId);
      this.resumeTimeoutId = null;
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedVehicle) {
      this.closeSpecs();
    }
  }

  get filteredVehicles(): FleetVehicleItem[] {
    if (this.activeFilter === 'all') {
      return this.vehicles;
    }
    return this.vehicles.filter((v) => v.category === this.activeFilter);
  }

  setFilter(filter: FleetFilterCategory): void {
    this.activeFilter = filter;
    this.goToSlide(0, false);
  }

  onMouseEnter(): void {
    this.isPaused = true;
  }

  onMouseLeave(): void {
    this.isPaused = false;
  }

  onUserInteract(): void {
    this.isPaused = true;
    this.restartAutoSlide();
    if (this.resumeTimeoutId !== null) {
      clearTimeout(this.resumeTimeoutId);
    }
    this.resumeTimeoutId = setTimeout(() => {
      this.isPaused = false;
    }, 6000);
  }

  goToSlide(index: number, smooth = true): void {
    const count = this.filteredVehicles.length;
    if (count === 0) {
      this.activeSlideIndex = 0;
      return;
    }

    this.activeSlideIndex = ((index % count) + count) % count;

    if (!this.isBrowser || !this.fleetTrack || window.innerWidth >= 768) {
      return;
    }

    const trackEl = this.fleetTrack.nativeElement;
    const cardEl = trackEl.children.item(this.activeSlideIndex) as HTMLElement | null;
    if (!cardEl) {
      return;
    }

    trackEl.scrollTo({
      left: cardEl.offsetLeft - 16,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  onBookVehicle(vehicle: FleetVehicleItem): void {
    this.bookVehicle.emit(vehicle);
    this.bookOnWhatsApp(vehicle);
  }

  bookOnWhatsApp(vehicle: FleetVehicleItem): void {
    if (!this.isBrowser) {
      return;
    }
    const text = `Namaste Meher Tours, I want to book / check availability for ${vehicle.name} (${vehicle.seating}).`;
    window.open(
      `https://wa.me/91${this.cleanPhoneNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    );
  }

  openSpecs(vehicle: FleetVehicleItem): void {
    this.selectedVehicle = vehicle;
    this.toggleBodyScroll(true);
    this.viewSpecs.emit(vehicle);
    if (this.route.snapshot.routeConfig?.path?.includes('fleet/:id')) {
      this.location.replaceState(`/fleet/${vehicle.id}`);
    }
  }

  closeSpecs(): void {
    this.selectedVehicle = null;
    this.toggleBodyScroll(false);
    if (this.route.snapshot.routeConfig?.path?.includes('fleet/:id')) {
      this.location.replaceState('/fleet');
    }
  }

  customizeInPlanner(vehicle: FleetVehicleItem): void {
    this.selectedVehicle = null;
    this.toggleBodyScroll(false);
    const label = vehicle.plannerVehicleLabel ?? `${vehicle.name} (${vehicle.seating})`;
    this.router.navigate(['/planner'], {
      queryParams: { vehicle: label }
    });
  }

  private findVehicleById(id: string): FleetVehicleItem | undefined {
    const aliasMap: Record<string, string> = {
      'force-traveller-26': 'traveller-26',
      'kia-carens-ertiga': 'kia-carens-muv'
    };
    const resolvedId = aliasMap[id] ?? id;
    return this.vehicles.find((v) => v.id === resolvedId);
  }

  private toggleBodyScroll(lock: boolean): void {
    if (!this.isBrowser) {
      return;
    }
    document.body.style.overflow = lock ? 'hidden' : '';
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    this.timerId = setInterval(() => {
      if (this.isPaused || !this.isBrowser || window.innerWidth >= 768) {
        return;
      }
      if (this.filteredVehicles.length > 1) {
        this.goToSlide(this.activeSlideIndex + 1, true);
      }
    }, this.autoSlideIntervalMs);
  }

  private restartAutoSlide(): void {
    this.startAutoSlide();
  }

  private stopAutoSlide(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}