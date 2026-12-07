import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero';
import { FleetComponent } from '../fleet/fleet';
import { PackagesComponent } from '../packages/packages';
import { LogisticsComponent } from '../logistics/logistics';
import { AdvantageFaqComponent } from '../advantage-faq/advantage-faq';
import { Footer } from '../../common/footer/footer';

@Component({
  imports: [HeroComponent, FleetComponent, PackagesComponent, LogisticsComponent, AdvantageFaqComponent, Footer],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
