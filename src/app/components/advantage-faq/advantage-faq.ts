import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface TrustAdvantageItem {
  id: string;
  icon: string;
  tone: 'teal' | 'green' | 'gold';
  title: string;
  description: string;
}

export interface ConciergeFaqItem {
  id: string;
  question: string;
  answer: string;
  open: boolean;
}

@Component({
  selector: 'app-advantage-faq',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './advantage-faq.html',
  styleUrl: './advantage-faq.scss'
})
export class AdvantageFaqComponent {
  @Input() phoneNumber = '9834996139';
  readonly currentYear = new Date().getFullYear();

  @Input() advantages: TrustAdvantageItem[] = [
    {
      id: 'chauffeurs',
      icon: 'bi bi-shield-check',
      tone: 'teal',
      title: 'Verified Highway Chauffeurs',
      description:
        'Polite, uniformed, background-verified drivers experienced in ghat roads and multi-state pilgrim routes.'
    },
    {
      id: 'showroom-fleet',
      icon: 'bi bi-stars',
      tone: 'green',
      title: 'Showroom-Condition Fleet',
      description:
        'Every Force Urbania, Traveller, Kia Carens, and Ertiga is deep-cleaned and AC-inspected before every trip.'
    },
    {
      id: 'upfront-pricing',
      icon: 'bi bi-cash-coin',
      tone: 'gold',
      title: 'Transparent Upfront Pricing',
      description:
        'Clear breakdown of per-km tariffs, driver allowance, tolls, and hotel room rates before confirmation.'
    }
  ];

  @Input() faqs: ConciergeFaqItem[] = [
    {
      id: 'q1',
      question:
        'Can I book both the vehicle (like Force Urbania or Ertiga) and hotel stays together?',
      answer:
        'Yes! That is our specialty. Meher Tours Management Company handles your complete itinerary—providing the vehicle, verified hotel rooms, meal plans, and local sightseeing under one coordinated package. You can also book only vehicles or only hotels if preferred.',
      open: true
    },
    {
      id: 'q2',
      question: 'What seating options are available for group travel?',
      answer:
        'We offer 6–7 seater Family MUVs (Kia Carens, Innova Crysta), 13–17 seater luxury Force Urbania vans, and 26-seater AC coaches for large families, corporate groups, and pilgrimages.',
      open: false
    },
    {
      id: 'q3',
      question: 'How do I confirm a booking and check availability?',
      answer:
        'Tap WhatsApp or call our 24/7 Nagpur concierge desk at 9834996139 with your travel dates and group size to receive an instant availability check and transparent quote.',
      open: false
    },
    {
      id: 'q4',
      question:
        'Do you provide wedding guest transportation and corporate event management?',
      answer:
        'Yes. Our Wedding & Corporate Fleet Desk handles airport pickups, multi-vehicle convoys, dedicated trip managers, and synchronized hotel check-in tracking.',
      open: false
    }
  ];

  @Output() whatsappClick = new EventEmitter<void>();

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }

  openWhatsApp(): void {
    this.whatsappClick.emit();
    const msg = 'Namaste Meher Tours, I have a question regarding fleet & hotel booking.';
    window.open(
      `https://wa.me/91${this.phoneNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener'
    );
  }
}