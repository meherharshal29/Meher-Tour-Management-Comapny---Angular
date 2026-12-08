import { Component, EventEmitter, Inject, Input, Output, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

export interface OwnerStatItem {
  value: string;
  label: string;
}

export interface OwnerProfileData {
  name: string;
  role: string;
  companyName: string;
  location: string;
  phoneNumber: string;
  verifiedLabel: string;
  bio: string;
  avatarUrl: string;
  stats: OwnerStatItem[];
  highlights: string[];
}

@Component({
  selector: 'app-owner-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './owner-details.html',
  styleUrl: './owner-details.scss',
})
export class OwnerDetails {
  private readonly isBrowser: boolean;

  @Input() eyebrow = 'FOUNDER & CONCIERGE DESK';

  @Input() owner: OwnerProfileData = {
    name: 'Harshal Meher',
    role: 'Founder & Managing Director',
    companyName: 'Meher Tours Management Company',
    location: 'Nagpur, Maharashtra • Pan-India',
    phoneNumber: '9834996139',
    verifiedLabel: 'Direct Concierge',
    bio: 'Leading personalized luxury fleet operations, curated pilgrimage & hill station packages, and synchronized hotel & guest logistics across Nagpur and central India with hands-on trip supervision.',
    avatarUrl:
      'assets/image/Profile.jpeg',
    stats: [
      { value: '24/7', label: 'Desk Support' },
      { value: '4.9★', label: 'Guest Rating' },
      { value: 'Pan-India', label: 'Route Coverage' },
    ],
    highlights: [
      'Direct accountability from quote to drop-off',
      'Handpicked fleet & verified partner stays',
      'Custom group, family & corporate itineraries',
      'Transparent billing with zero hidden surprises',
    ],
  };

  @Output() whatsappContact = new EventEmitter<OwnerProfileData>();

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  get cleanPhone(): string {
    return this.owner.phoneNumber.replace(/\D/g, '');
  }

  contactWhatsApp(): void {
    this.whatsappContact.emit(this.owner);
    if (!this.isBrowser) {
      return;
    }
    const msg = `Namaste ${this.owner.name} (${this.owner.companyName}), I would like to connect regarding a trip booking.`;
    const url = `https://wa.me/91${this.cleanPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
  }
}