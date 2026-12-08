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

export interface TourPackageItem {
  id: string;
  durationBadge: string;
  routeSummary: string;
  detailSubroute?: string;
  title: string;
  description: string;
  fullDescription?: string;
  inclusions: string[];
  modalHighlights?: string[];
  plannerDestination?: string;
  imageUrl: string;
}

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packages.html',
  styleUrl: './packages.scss'
})
export class PackagesComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly isBrowser: boolean;

  @ViewChild('packagesTrack') packagesTrack?: ElementRef<HTMLDivElement>;

  @Input() autoSlideIntervalMs = 4200;
  @Input() phoneNumber = '9834996139';

  @Input() packages: TourPackageItem[] = [
    {
      id: 'pachmarhi-retreat',
      durationBadge: '3D / 2N',
      routeSummary: 'Ex-Nagpur • Bee Falls, Dhoopgarh & Caves',
      detailSubroute: 'Ex-Nagpur • Dhoopgarh Sunset, Bee Falls & Pandav Caves',
      title: 'Pachmarhi Queen of Satpura Retreat',
      description:
        'Escape to Madhya Pradesh’s lush green hill station. We arrange your scenic drive, verified resort stay, and local sightseeing.',
      fullDescription:
        'Escape to Madhya Pradesh’s lush green hill station with scenic highway & ghat driving, verified resort accommodation, Dhoopgarh viewpoint visits, and curated sightseeing.',
      inclusions: ['Private Vehicle', '2N Resort', 'Sightseeing', 'Breakfast & Dinner'],
      modalHighlights: [
        'Private Chauffeur-Driven AC Vehicle from Nagpur',
        '2 Nights Stay at Verified Hill Resort',
        'Dhoopgarh, Bee Falls & Sightseeing Coordination',
        'Breakfast & Dinner Meal Plan Included'
      ],
      plannerDestination: 'Pachmarhi',
      imageUrl:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'ujjain-omkareshwar',
      durationBadge: '3D / 2N',
      routeSummary: 'Ex-Nagpur • Mahakal Lok & Narmada Ghat',
      detailSubroute: 'Ex-Nagpur • Mahakaleshwar & Omkareshwar • Custom Group & Family Rates',
      title: 'Ujjain & Omkareshwar Jyotirlinga Yatra',
      description:
        'Complete spiritual journey covering Shri Mahakaleshwar Temple, Mahakal Lok Corridor, Kal Bhairav, and Omkareshwar Jyotirlinga with clean family hotel stay.',
      fullDescription:
        'Complete spiritual journey covering Shri Mahakaleshwar Temple, Mahakal Lok Corridor, Kal Bhairav, and Omkareshwar Jyotirlinga with comfortable family hotel stays near the temple zone.',
      inclusions: ['AC Cab / Urbania', '2N Verified Hotel', 'Darshan Assist', 'Breakfast'],
      modalHighlights: [
        'Doorstep Pickup & Drop in AC Vehicle',
        '2 Nights Stay in Clean 3-Star Family Hotel',
        'Assisted Bhasma Aarti & Darshan Guidance',
        'All Tolls, Parking & Driver Allowance Covered'
      ],
      plannerDestination: 'Ujjain & Omkareshwar',
      imageUrl:
        'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'tadoba-safari',
      durationBadge: '2D / 1N',
      routeSummary: 'Ex-Nagpur • Moharli & Kolara Core Zones',
      detailSubroute: 'Ex-Nagpur • Moharli, Kolara & Khadsangi Tiger Zones',
      title: 'Tadoba Tiger Reserve & Jungle Resort',
      description:
        'Synchronized forest lodge check-in, open gypsy safari coordination, and door-to-door luxury MUV transfers from Nagpur.',
      fullDescription:
        'Seamless wildlife getaway from Nagpur with comfortable MUV/Urbania transfers, verified nature resort check-in, and timely safari gate coordination.',
      inclusions: ['Chauffeur MUV', '1N Jungle Resort', 'Safari Coordination', 'All Meals'],
      modalHighlights: [
        'Direct Pickup & Drop from Any Location in Nagpur',
        '1 Night Stay at Nature / Jungle Resort',
        'Safari Gate & Gypsy Timing Coordination',
        'All Tolls, Parking & Concierge Support'
      ],
      plannerDestination: 'Tadoba Safari',
      imageUrl:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80'
    }
  ];

  @Output() viewDetails = new EventEmitter<TourPackageItem>();
  @Output() getQuote = new EventEmitter<TourPackageItem>();
  @Output() viewAll = new EventEmitter<void>();

  activeSlideIndex = 0;
  selectedPackage: TourPackageItem | null = null;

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
      const pkgId = params.get('id');
      if (pkgId) {
        const match = this.findPackageById(pkgId);
        if (match) {
          this.selectedPackage = match;
          this.toggleBodyScroll(true);
        }
      } else {
        this.selectedPackage = null;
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
    if (this.selectedPackage) {
      this.closeDetails();
    }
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
    if (this.resumeTimeoutId !== null) {
      clearTimeout(this.resumeTimeoutId);
    }
    this.resumeTimeoutId = setTimeout(() => {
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

  openDetails(pkg: TourPackageItem): void {
    this.selectedPackage = pkg;
    this.toggleBodyScroll(true);
    this.viewDetails.emit(pkg);
    if (this.route.snapshot.routeConfig?.path?.includes('packages/:id')) {
      this.location.replaceState(`/packages/${pkg.id}`);
    }
  }

  onViewDetails(pkg: TourPackageItem): void {
    this.openDetails(pkg);
  }

  closeDetails(): void {
    this.selectedPackage = null;
    this.toggleBodyScroll(false);
    if (this.route.snapshot.routeConfig?.path?.includes('packages/:id')) {
      this.location.replaceState('/packages');
    }
  }

  onGetQuote(pkg: TourPackageItem): void {
    this.getQuote.emit(pkg);
    this.getQuoteOnWhatsApp(pkg);
  }

  getQuoteOnWhatsApp(pkg: TourPackageItem): void {
    if (!this.isBrowser) {
      return;
    }
    const text = `Namaste Meher Tours, I would like a quote for "${pkg.title}" (${pkg.durationBadge} • ${pkg.routeSummary}).`;
    window.open(
      `https://wa.me/91${this.cleanPhoneNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    );
  }

  customizeInPlanner(pkg: TourPackageItem): void {
    this.selectedPackage = null;
    this.toggleBodyScroll(false);
    this.router.navigate(['/planner'], {
      queryParams: {
        route: pkg.plannerDestination ?? pkg.title,
        package: pkg.title
      }
    });
  }

  onViewAll(): void {
    this.viewAll.emit();
    this.router.navigate(['/packages']);
  }

  private findPackageById(id: string): TourPackageItem | undefined {
    const aliasMap: Record<string, string> = {
      'ujjain-omkareshwar-yatra': 'ujjain-omkareshwar',
      'pachmarhi-satpura-retreat': 'pachmarhi-retreat',
      'tadoba-jungle-safari': 'tadoba-safari'
    };
    const resolvedId = aliasMap[id] ?? id;
    return this.packages.find((p) => p.id === resolvedId);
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