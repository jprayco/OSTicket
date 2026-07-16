import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => {
      return import('./module/home/home').then((m) => m.Home);
    },
  },
  {
    path: 'home/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'calendar/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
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
    path: 'ticket/cancelled',
    loadComponent: () => {
      return import('./module/ticket/ticket').then((m) => m.Ticket);
    },
  },
  {
    path: 'ticket/new-ticket/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'ticket/pending/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'ticket/resolved/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'ticket/closed/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'ticket/cancelled/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'cr-ticket/new-ticket',
    loadComponent: () => {
      return import('./module/ticket-cr/ticket-cr').then((m) => m.TicketCr);
    },
  },
  {
    path: 'cr-ticket/pending',
    loadComponent: () => {
      return import('./module/ticket-cr/ticket-cr').then((m) => m.TicketCr);
    },
  },
  {
    path: 'cr-ticket/resolved',
    loadComponent: () => {
      return import('./module/ticket-cr/ticket-cr').then((m) => m.TicketCr);
    },
  },
  {
    path: 'cr-ticket/closed',
    loadComponent: () => {
      return import('./module/ticket-cr/ticket-cr').then((m) => m.TicketCr);
    },
  },
  {
    path: 'cr-ticket/cancelled',
    loadComponent: () => {
      return import('./module/ticket-cr/ticket-cr').then((m) => m.TicketCr);
    },
  },
  {
    path: 'cr-ticket/new-ticket/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'cr-ticket/pending/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'cr-ticket/resolved/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'cr-ticket/closed/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
    },
  },
  {
    path: 'cr-ticket/cancelled/:id',
    loadComponent: () => {
      return import('./module/ticket-item-view/ticket-item-view').then((m) => m.TicketItemView);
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
  {
    path: 'calendar',
    loadComponent: () => {
      return import('./module/calendar/calendar').then((m) => m.Calendar);
    },
  },
  {
    path: 'user-management',
    loadComponent: () => {
      return import('./module/user-management/user-management').then((m) => m.UserManagement);
    },
  },
  {
    path: '**',
    loadComponent: () => {
      return import('./module/not-found/not-found').then((m) => m.NotFound);
    },
  },
];
