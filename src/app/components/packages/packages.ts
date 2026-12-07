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

export interface TourPackageItem {
  id: string;
  durationBadge: string;
  routeSummary: string;
  title: string;
  description: string;
  inclusions: string[];
  imageUrl: string;
}

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packages.html',
  styleUrl: './packages.scss'
})
export class PackagesComponent implements AfterViewInit, OnDestroy {
  @ViewChild('packagesTrack') packagesTrack?: ElementRef<HTMLDivElement>;

  @Input() autoSlideIntervalMs = 4200;

  @Input() packages: TourPackageItem[] = [
    {
      id: 'pachmarhi-retreat',
      durationBadge: '3D / 2N',
      routeSummary: 'Ex-Nagpur • Bee Falls, Dhoopgarh & Caves',
      title: 'Pachmarhi Queen of Satpura Retreat',
      description:
        'Escape to Madhya Pradesh’s lush green hill station. We arrange your scenic drive, verified resort stay, and local sightseeing.',
      inclusions: ['Private Vehicle', '2N Resort', 'Sightseeing', 'Breakfast & Dinner'],
      imageUrl:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'ujjain-omkareshwar',
      durationBadge: '3D / 2N',
      routeSummary: 'Ex-Nagpur • Mahakal Lok & Narmada Ghat',
      title: 'Ujjain & Omkareshwar Jyotirlinga Yatra',
      description:
        'Comfortable family pilgrimage with early morning Bhasma Aarti assistance, verified hotels near temple corridors, and highway chauffeur.',
      inclusions: ['Urbania / MUV', '2N Verified Hotel', 'Darshan Assistance', 'All Tolls Included'],
      imageUrl:
        'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'tadoba-safari',
      durationBadge: '2D / 1N',
      routeSummary: 'Ex-Nagpur • Moharli & Kolara Core Zones',
      title: 'Tadoba Tiger Reserve & Jungle Resort',
      description:
        'Synchronized forest lodge check-in, open gypsy safari coordination, and door-to-door luxury MUV transfers from Nagpur.',
      inclusions: ['Chauffeur MUV', '1N Jungle Resort', 'Safari Coordination', 'All Meals'],
      imageUrl:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80'
    }
  ];

  @Output() viewDetails = new EventEmitter<TourPackageItem>();
  @Output() getQuote = new EventEmitter<TourPackageItem>();
  @Output() viewAll = new EventEmitter<void>();

  activeSlideIndex = 0;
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

  onMouseEnter(): void {
    this.isPaused = true;
  }

  onMouseLeave(): void {
    this.isPaused = false;
  }

  onUserInteract(): void {
    this.isPaused = true;
    this.startAutoSlide();
    setTimeout(() => {
      this.isPaused = false;
    }, 6000);
  }

  goToSlide(index: number, smooth = true): void {
    const count = this.packages.length;
    if (count === 0) {
      this.activeSlideIndex = 0;
      return;
    }

    this.activeSlideIndex = ((index % count) + count) % count;

    if (!this.isBrowser || !this.packagesTrack || window.innerWidth >= 768) {
      return;
    }

    const trackEl = this.packagesTrack.nativeElement;
    const cardEl = trackEl.children.item(this.activeSlideIndex) as HTMLElement | null;
    if (!cardEl) {
      return;
    }

    trackEl.scrollTo({
      left: cardEl.offsetLeft - 16,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  onViewDetails(pkg: TourPackageItem): void {
    this.viewDetails.emit(pkg);
  }

  onGetQuote(pkg: TourPackageItem): void {
    this.getQuote.emit(pkg);
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    this.timerId = setInterval(() => {
      if (this.isPaused || !this.isBrowser || window.innerWidth >= 768) {
        return;
      }
      if (this.packages.length > 1) {
        this.goToSlide(this.activeSlideIndex + 1, true);
      }
    }, this.autoSlideIntervalMs);
  }

  private stopAutoSlide(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}