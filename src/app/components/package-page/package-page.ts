import { Component, Inject, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

export type PackageFilterCategory = 'all' | 'pilgrimage' | 'hill-stations' | 'wildlife';

export interface TourPackageCatalogItem {
  id: string;
  category: Exclude<PackageFilterCategory, 'all'>;
  durationBadge: string;
  routeOverlay: string;
  detailSubroute: string;
  title: string;
  description: string;
  fullDescription: string;
  cardInclusions: string[];
  modalHighlights: string[];
  plannerDestination: string;
  imageUrl: string;
}

@Component({
  imports: [CommonModule],
  selector: 'app-package-page',
  styleUrl: './package-page.scss',
  templateUrl: './package-page.html',
})
export class PackagePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly isBrowser: boolean;

  readonly phoneNumber = '9834996139';
  activeFilter: PackageFilterCategory = 'all';
  selectedPackage: TourPackageCatalogItem | null = null;

  readonly filterTabs: { id: PackageFilterCategory; label: string }[] = [
    { id: 'all', label: 'All Packages' },
    { id: 'pilgrimage', label: 'Pilgrimage' },
    { id: 'hill-stations', label: 'Hill Stations' },
    { id: 'wildlife', label: 'Wildlife' },
  ];

  readonly packages: TourPackageCatalogItem[] = [
    {
      id: 'ujjain-omkareshwar-yatra',
      category: 'pilgrimage',
      durationBadge: '3D / 2N',
      routeOverlay: 'Ex-Nagpur • Mahakaleshwar & Omkareshwar',
      detailSubroute: 'Ex-Nagpur • Mahakaleshwar & Omkareshwar • Custom Group & Family Rates',
      title: 'Ujjain & Omkareshwar Jyotirlinga Yatra',
      description:
        'Complete spiritual journey covering Shri Mahakaleshwar Temple, Mahakal Lok Corridor, Kal Bhairav, and Omkareshwar Jyotirlinga with clean family hotel stay.',
      fullDescription:
        'Complete spiritual journey covering Shri Mahakaleshwar Temple, Mahakal Lok Corridor, Kal Bhairav, and Omkareshwar Jyotirlinga with comfortable family hotel stays near the temple zone.',
      cardInclusions: ['AC Cab / Urbania', '2N Verified Hotel', 'Darshan Assist', 'Breakfast'],
      modalHighlights: [
        'Doorstep Pickup & Drop in AC Vehicle',
        '2 Nights Stay in Clean 3-Star Family Hotel',
        'Assisted Bhasma Aarti & Darshan Guidance',
        'All Tolls, Parking & Driver Allowance Covered',
      ],
      plannerDestination: 'Ujjain & Omkareshwar',
      imageUrl:
        'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'pachmarhi-satpura-retreat',
      category: 'hill-stations',
      durationBadge: '3D / 2N',
      routeOverlay: 'Ex-Nagpur • Bee Falls, Dhoopgarh & Caves',
      detailSubroute: 'Ex-Nagpur • Dhoopgarh Sunset, Bee Falls & Pandav Caves',
      title: 'Pachmarhi Queen of Satpura Retreat',
      description:
        'Escape to Madhya Pradesh’s lush green hill station. We arrange your scenic drive, verified resort stay, and local sightseeing.',
      fullDescription:
        'Escape to Madhya Pradesh’s lush green hill station with scenic highway & ghat driving, verified resort accommodation, Dhoopgarh viewpoint visits, and curated sightseeing.',
      cardInclusions: ['Private Vehicle', '2N Resort', 'Sightseeing', 'Breakfast & Dinner'],
      modalHighlights: [
        'Private Chauffeur-Driven AC Vehicle from Nagpur',
        '2 Nights Stay at Verified Hill Resort',
        'Dhoopgarh, Bee Falls & Sightseeing Coordination',
        'Breakfast & Dinner Meal Plan Included',
      ],
      plannerDestination: 'Pachmarhi',
      imageUrl:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'tadoba-jungle-safari',
      category: 'wildlife',
      durationBadge: '2D / 1N',
      routeOverlay: 'Ex-Nagpur • Moharli & Kolara Core Zones',
      detailSubroute: 'Ex-Nagpur • Moharli, Kolara & Khadsangi Tiger Zones',
      title: 'Tadoba Tiger Reserve & Jungle Resort',
      description:
        'Seamless wildlife getaway from Nagpur with comfortable MUV/Urbania transfers, verified forest resort check-in, and safari coordination.',
      fullDescription:
        'Seamless wildlife getaway from Nagpur with comfortable MUV/Urbania transfers, verified nature resort check-in, and timely safari gate coordination.',
      cardInclusions: ['Chauffeur MUV', '1N Jungle Resort', 'Safari Coordination', 'Breakfast & Dinner'],
      modalHighlights: [
        'Direct Pickup & Drop from Any Location in Nagpur',
        '1 Night Stay at Nature / Jungle Resort',
        'Safari Gate & Gypsy Timing Coordination',
        'All Tolls, Parking & Concierge Support',
      ],
      plannerDestination: 'Tadoba Safari',
      imageUrl:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    const pkgId = this.route.snapshot.paramMap.get('id');
    if (pkgId) {
      const match = this.packages.find((p) => p.id === pkgId);
      if (match) {
        this.selectedPackage = match;
      }
    }
  }

  get filteredPackages(): TourPackageCatalogItem[] {
    if (this.activeFilter === 'all') {
      return this.packages;
    }
    return this.packages.filter((p) => p.category === this.activeFilter);
  }

  setFilter(filter: PackageFilterCategory): void {
    this.activeFilter = filter;
  }

  openDetails(pkg: TourPackageCatalogItem): void {
    this.selectedPackage = pkg;
  }

  closeDetails(): void {
    this.selectedPackage = null;
  }

  getQuoteOnWhatsApp(pkg: TourPackageCatalogItem): void {
    if (!this.isBrowser) {
      return;
    }
    const text = `Namaste Meher Tours, I would like a quote for "${pkg.title}" (${pkg.durationBadge} • ${pkg.routeOverlay}).`;
    window.open(
      `https://wa.me/91${this.phoneNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    );
  }

  customizeInPlanner(pkg: TourPackageCatalogItem): void {
    this.selectedPackage = null;
    this.router.navigate(['/planner'], {
      queryParams: {
        route: pkg.plannerDestination,
        package: pkg.title,
      },
    });
  }
}