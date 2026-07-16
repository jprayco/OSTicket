import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import Keycloak from 'keycloak-js';
import { ChatService } from '../../service/api/chat-service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  router = inject(Router);
  private keycloak = inject(Keycloak); // ← inject directly, no custom service needed
  private chatService = inject(ChatService);

  get username(): string {
    return this.keycloak.tokenParsed?.['name'] ?? 'Guest';
  }

  pathToPageName: Record<string, string> = {
    '/home': 'Home',
    '/ticket/new-ticket': 'New Tickets',
    '/ticket/pending': 'Pending Tickets',
    '/ticket/resolved': 'Resolved Tickets',
    '/ticket/closed': 'Closed Tickets',
    '/ticket/failed': 'Failed Tickets',
    '/cr-ticket/new-ticket': 'New CR Tickets',
    '/cr-ticket/pending': 'Pending CR Tickets',
    '/cr-ticket/resolved': 'Resolved CR Tickets',
    '/cr-ticket/closed': 'Closed CR Tickets',
    '/cr-ticket/failed': 'Failed CR Tickets',
    '/client': 'Clients',
    '/reports': 'Reports',
    '/ticket-settings': 'Ticket Settings',
    '/logs': 'Logs',
    '/calendar': 'Calendar',
    '/user-management': 'User Management',
  };

  get currentPage(): string {
    const url = this.router.url;

    // check static routes first
    if (this.pathToPageName[url]) {
      return this.pathToPageName[url];
    }

    // check dynamic routes - order matters, more specific first
    if (url.match(/^\/cr-ticket\//)) {
      return 'CR Ticket';
    }

    if (url.match(/^\/ticket\//)) {
      return 'Ticket';
    }

    if (url.match(/^\/user-management\//)) {
      return 'User Management';
    }

    return '';
  }

  logout() {
    this.keycloak.logout({ redirectUri: 'http://localhost:4200' });
    this.chatService.clearSession();
  }
}
