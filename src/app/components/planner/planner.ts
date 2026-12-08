import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Footer } from '../../common/footer/footer';

export interface TripPlannerFormData {
  serviceNeed: string;
  pickupCity: string;
  destination: string;
  travelDate: string;
  travelers: number;
  preferredVehicle: string;
  hotelPreference: string;
  customerName: string;
  customerPhone: string;
}

export interface VehicleRecommendation {
  vehicleTitle: string;
  summary: string;
  imageUrl: string;
}

@Component({
  selector: 'app-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './planner.html',
  styleUrl: './planner.scss',
})
export class Planner implements OnInit {
  @Input() conciergePhone = '9834996139';
  @Input() prefillRoute = '';
  @Input() prefillService = '';
  @Input() prefillTravelers?: number;

  @Output() inquirySubmitted = new EventEmitter<TripPlannerFormData>();

  readonly serviceOptions: string[] = [
    'Complete Tour Package (Vehicle + Hotel Stay + Sightseeing)',
    'Outstation / Local Vehicle Rental Only',
    'Hotel Stay & Group Room Management Only',
    'Wedding / Corporate Event Guest Logistics',
  ];

  readonly quickDestinationChips: string[] = [
    'Ujjain & Omkareshwar',
    'Pachmarhi',
    'Tadoba Safari',
  ];

  readonly vehicleOptions: string[] = [
    'Auto-Recommended Best Fit',
    'Force Urbania (13/17 Seater Luxury)',
    'Force Traveller (26 Seater)',
    'Kia Carens (6/7 Seater)',
    'Maruti Ertiga (6/7 Seater)',
    'Toyota Innova Crysta (7 Seater)',
    'Swift Dzire / Sedan (4 Seater)',
  ];

  readonly hotelOptions: string[] = [
    '3-Star Deluxe Verified Hotel',
    '4-Star Premium Hotel / Resort',
    'Budget Clean Family Stay',
    'No Hotel Needed (Vehicle Only)',
  ];

  formData: TripPlannerFormData = {
    serviceNeed: 'Complete Tour Package (Vehicle + Hotel Stay + Sightseeing)',
    pickupCity: 'Nagpur',
    destination: '',
    travelDate: '2026-12-08',
    travelers: 6,
    preferredVehicle: 'Auto-Recommended Best Fit',
    hotelPreference: '3-Star Deluxe Verified Hotel',
    customerName: '',
    customerPhone: '',
  };

  validationError = '';

  ngOnInit(): void {
    if (this.prefillRoute) {
      this.formData.destination = this.prefillRoute;
    }
    if (this.prefillService && this.serviceOptions.includes(this.prefillService)) {
      this.formData.serviceNeed = this.prefillService;
    }
    if (typeof this.prefillTravelers === 'number' && this.prefillTravelers >= 1) {
      this.formData.travelers = Math.min(80, Math.max(1, this.prefillTravelers));
    }
  }

  get formattedTravelDate(): string {
    if (!this.formData.travelDate) {
      return '08 Dec 2026';
    }
    const parts = this.formData.travelDate.split('-');
    if (parts.length !== 3) {
      return this.formData.travelDate;
    }
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const dateObj = new Date(year, month, day);
    if (Number.isNaN(dateObj.getTime())) {
      return this.formData.travelDate;
    }
    return dateObj.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  get recommendedMatch(): VehicleRecommendation {
    const pax = this.formData.travelers;

    if (pax <= 4) {
      return {
        vehicleTitle: 'Swift Dzire / Executive Sedan (4 Seater)',
        summary: 'Most economical & swift choice for 1–4 passengers with standard luggage.',
        imageUrl:
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400&q=80',
      };
    }

    if (pax <= 7) {
      return {
        vehicleTitle: 'Kia Carens / Maruti Ertiga / Innova Crysta (6–7 Seater)',
        summary: 'Spacious 3-row AC MUV comfort ideal for families up to 7 travelers.',
        imageUrl:
          'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=400&q=80',
      };
    }

    if (pax <= 17) {
      return {
        vehicleTitle: 'Force Urbania Luxury Van (13–17 Seater)',
        summary: 'Pushback recliner seats, panoramic glass & dual AC for group retreats.',
        imageUrl:
          'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80',
      };
    }

    return {
      vehicleTitle: 'Force Traveller (26-Seater Coach)',
      summary: 'High-capacity mini-coach engineered for large families, yatras & convoys.',
      imageUrl:
        'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=400&q=80',
    };
  }

  get activeVehicleSummary(): string {
    if (this.formData.preferredVehicle === 'Auto-Recommended Best Fit') {
      return this.recommendedMatch.vehicleTitle;
    }
    return this.formData.preferredVehicle;
  }

  selectQuickRoute(route: string): void {
    this.formData.destination = route;
    this.validationError = '';
  }

  updateTravelers(delta: number): void {
    const nextCount = this.formData.travelers + delta;
    this.formData.travelers = Math.min(80, Math.max(1, nextCount));
  }

  submitInquiry(): void {
    const destinationTrimmed = this.formData.destination.trim();
    const nameTrimmed = this.formData.customerName.trim();
    const phoneDigits = this.formData.customerPhone.replace(/\D/g, '');

    if (!destinationTrimmed || !nameTrimmed || phoneDigits.length < 10) {
      this.validationError = 'Please enter destination, your name, and mobile number.';
      return;
    }

    this.validationError = '';
    this.inquirySubmitted.emit({ ...this.formData });

    const lines = [
      'Namaste Meher Tours Management Company,',
      'I would like a quote for my upcoming trip:',
      `• Service: ${this.formData.serviceNeed}`,
      `• Route: ${this.formData.pickupCity || 'Nagpur'} -> ${destinationTrimmed}`,
      `• Travel Date: ${this.formattedTravelDate}`,
      `• Travelers: ${this.formData.travelers} Pax`,
      `• Vehicle: ${this.activeVehicleSummary}`,
      `• Hotel: ${this.formData.hotelPreference}`,
      `• Name: ${nameTrimmed}`,
      `• Mobile: ${phoneDigits}`,
    ];

    const waUrl = `https://wa.me/91${this.conciergePhone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener');
  }
}