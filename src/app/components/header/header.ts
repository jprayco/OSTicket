import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
 router = inject(Router);

  pathToPageName: Record<string, string> = {
    '/home': 'Home',
    '/ticket/new-ticket': 'New Tickets',
    '/ticket/pending': 'Pending Tickets',
    '/ticket/resolved': 'Resolved Tickets',
    '/ticket/closed': 'Closed Tickets',
    '/ticket/failed': 'Failed Tickets',
    '/client': 'Client',
    '/reports': 'Reports',
    '/ticket-settings': 'Ticket Settings',
    '/logs': 'Logs',
  };

  get currentPage(): string {
    return this.pathToPageName[this.router.url] ?? 'Ticket';
  }
}
