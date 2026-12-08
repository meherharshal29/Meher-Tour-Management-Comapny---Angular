import { Routes } from '@angular/router';
import { Home } from './components/home/home';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Meher Tours — Nagpur • Pan-India Concierge'
    },
    {
        path: 'fleet',
        loadComponent: () =>
            import('./components/fleet-page/fleet-page').then((m) => m.FleetPage),
        title: 'Signature Luxury Fleet | Meher Tours'
    },
    {
        path: 'fleet/:id',
        loadComponent: () =>
            import('./components/fleet/fleet').then((m) => m.FleetComponent),
        title: 'Vehicle Details | Meher Tours'
    },
    {
        path: 'packages',
        loadComponent: () =>
            import('./components/package-page/package-page').then((m) => m.PackagePage),
        title: 'Curated Tour Packages | Meher Tours'
    },
    {
        path: 'packages/:id',
        loadComponent: () =>
            import('./components/packages/packages').then((m) => m.PackagesComponent),
        title: 'Tour Package Details | Meher Tours'
    },
    {
        path: 'planner',
        loadComponent: () =>
            import('./components/planner/planner').then((m) => m.Planner),
        title: 'Smart Trip & Fleet Planner | Meher Tours'
    },
    {
        path: 'logistics',
        loadComponent: () =>
            import('./components/logistics/logistics').then((m) => m.LogisticsComponent),
        title: 'Hotel Stays & Guest Logistics | Meher Tours'
    },
    {
        path: 'faq',
        loadComponent: () =>
            import('./components/advantage-faq/advantage-faq').then((m) => m.AdvantageFaqComponent),
        title: 'Why Trust Us & FAQ | Meher Tours'
    },
    {
        path: 'about',
        loadComponent: () =>
            import('./components/owner-details/owner-details').then((m) => m.OwnerDetails),
        title: 'About Us & Founder Desk | Meher Tours'
    },
    {
        path: '**',
        redirectTo: ''
    }
];