import { Routes } from '@angular/router';
import { SummaryGuard } from './core/guards/summary.guard';

export const routes: Routes = [
  {
    path: 'form',
    loadComponent: () => import('./features/form/stepper/stepper.component').then(m => m.StepperComponent) 
  },
  {
    path: 'summary',
    canActivate:[SummaryGuard],
    loadComponent: () => import('./features/form/summary/summary.component').then(m => m.SummaryComponent) 
  },
  {
    path: '**',
    redirectTo: '/form'  
  }
];
