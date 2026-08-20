import { Routes } from '@angular/router';

export const portfolioRoutes: Routes = [
  {
    path: '',
    title: 'Lydie Diep — Digital Marketing & Content Strategy',
    loadComponent: () =>
      import('./portfolio-page/portfolio-page.component').then((m) => m.PortfolioPageComponent)
  }
];
