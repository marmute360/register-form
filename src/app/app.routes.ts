import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'form',
    loadComponent: () => import('./components/form/stepper/stepper.component').then(m => m.StepperComponent) 
  },
  {
    path: 'summary',
    loadComponent: () => import('./components/form/summary/summary.component').then(m => m.SummaryComponent) 
  },
  {
    path: '**',
    redirectTo: '/form'  
  }
];
