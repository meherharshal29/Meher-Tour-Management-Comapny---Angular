import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  Output,
  PLATFORM_ID,
  ViewChild
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

export interface FleetVehicleItem {
  id: string;
  category: 'urbania' | '26-seater' | 'family-muv';
  badge: string;
  name: string;
  seating: string;
  acLabel: string;
  highlights: string;
  description: string;
  imageUrl: string;
}

@Component({
  selector: 'app-fleet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fleet.html',
  styleUrl: './fleet.scss'
})
export class FleetComponent implements AfterViewInit, OnDestroy {
  @ViewChild('fleetTrack') fleetTrack?: ElementRef<HTMLDivElement>;

  @Input() autoSlideIntervalMs = 3800;

  @Input() set selectedCategory(value: string) {
    if (value === 'urbania' || value === '26-seater' || value === 'family-muv') {
      this.activeFilter = value;
    } else {
      this.activeFilter = 'all';
    }
    this.goToSlide(0, false);
  }

  activeFilter: 'all' | 'urbania' | '26-seater' | 'family-muv' = 'all';
  activeSlideIndex = 0;

  @Input() vehicles: FleetVehicleItem[] = [
    {
      id: 'force-urbania',
      category: 'urbania',
      badge: 'Luxury Executive Van',
      name: 'Force Urbania (13 & 17-Seater)',
      seating: '13–17 Seater',
      acLabel: 'Dual Cabin AC',
      highlights: 'Recliner Captain Seats • Panoramic Windows',
      description:
        'Next-gen luxury van engineered for VIP family retreats, multi-state pilgrimages, and executive corporate travel.',
      imageUrl:
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'traveller-26',
      category: '26-seater',
      badge: 'Large Group Coach',
      name: 'Force Traveller (26-Seater Coach)',
      seating: '26 Seater',
      acLabel: 'Full AC',
      highlights: 'Roof + Boot • Dual High-Output AC',
      description:
        'Spacious 26-seater mini-coach engineered for large joint families, pilgrimage yatras, and wedding guest convoys.',
      imageUrl:
        'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'kia-carens-muv',
      category: 'family-muv',
      badge: 'Premium Family MUV',
      name: 'Kia Carens / Innova Crysta',
      seating: '6–7 Seater',
      acLabel: 'Climate Control',
      highlights: 'Plush Leather • Highway Comfort',
      description:
        'Smooth chauffeur-driven MUVs ideal for weekend hill station getaways, Tadoba safaris, and airport transfers.',
      imageUrl:
        'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80'
    }
  ];

  @Output() bookVehicle = new EventEmitter<FleetVehicleItem>();
  @Output() viewSpecs = new EventEmitter<FleetVehicleItem>();
  @Output() viewAll = new EventEmitter<void>();

  private timerId: ReturnType<typeof setInterval> | null = null;
  private isPaused = false;
  private readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.startAutoSlide();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  get filteredVehicles(): FleetVehicleItem[] {
    if (this.activeFilter === 'all') {
      return this.vehicles;
    }
    return this.vehicles.filter((v) => v.category === this.activeFilter);
  }

  setFilter(filter: 'all' | 'urbania' | '26-seater' | 'family-muv'): void {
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
    // Pause auto-slide briefly when user manually swipes/scrolls on mobile
    this.isPaused = true;
    this.restartAutoSlide();
    setTimeout(() => {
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

    if (!this.isBrowser || !this.fleetTrack) {
      return;
    }

    // Only scroll horizontal carousel on mobile viewports (< 768px)
    if (window.innerWidth >= 768) {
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
  }

  onOpenSpecs(vehicle: FleetVehicleItem): void {
    this.viewSpecs.emit(vehicle);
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