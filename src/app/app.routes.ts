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
    path: 'ticket/new-ticket',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
  {
    path: 'ticket/pending',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
  {
    path: 'ticket/resolved',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
  {
    path: 'ticket/closed',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
  {
    path: 'ticket/failed',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
  {
    path: 'client',
    loadComponent: () => {
      return import('./module/client/client').then((m) => m.Client);
    },
  },
  {
    path: 'reports',
    loadComponent: () => {
      return import('./module/reports/reports').then((m) => m.Reports);
    },
  },
  {
    path: 'ticket-settings',
    loadComponent: () => {
      return import('./module/ticket-settings/ticket-settings').then((m) => m.TicketSettings);
    },
  },
  {
    path: 'logs',
    loadComponent: () => {
      return import('./module/logs/logs').then((m) => m.Logs);
    },
  },
];
