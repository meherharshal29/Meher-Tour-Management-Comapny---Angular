import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
export type MobileNavTab = 'home' | 'fleet' | 'packages' | 'planner';
@Component({
  imports: [CommonModule],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  @Input() activeTab: MobileNavTab = 'home';
  @Output() tabChange = new EventEmitter<MobileNavTab>();

  readonly tabs: { id: MobileNavTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'bi bi-house-door-fill' },
    { id: 'fleet', label: 'Fleet', icon: 'bi bi-bus-front' },
    { id: 'packages', label: 'Packages', icon: 'bi bi-briefcase' },
    { id: 'planner', label: 'Planner', icon: 'bi bi-calendar2-plus' }
  ];

  selectTab(tab: MobileNavTab): void {
    this.activeTab = tab;
    this.tabChange.emit(tab);
  }
}
