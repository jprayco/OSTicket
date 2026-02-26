import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./module/login/login').then((m) => m.Login);
    },
  },
  {
    path: 'home',
    loadComponent: () => {
      return import('./module/home/home').then((m) => m.Home);
    },
  },
  {
    path: 'ticket',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
];
