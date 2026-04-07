import { Component, inject, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { TicketItem } from '../../components/ticketComponents/ticket-item/ticket-item';
import { TicketNav } from '../../components/ticketComponents/ticket-nav/ticket-nav';
import { ActionNav } from '../../components/action-nav/action-nav';
import { TicketService } from '../../service/api/ticket-service';
import { Pagination } from '../../components/pagination/pagination';
import { Loading } from '../../components/loading/loading';
import { Router } from '@angular/router';
import { Alert } from '../../components/alert/alert';

@Component({
  selector: 'app-ticket',
  imports: [Layout, TicketItem, TicketNav, ActionNav, Pagination, Loading, Alert],
  templateUrl: './ticket.html',
  styleUrl: './ticket.scss',
})
export class Ticket {
  router = inject(Router);
  ticketService = inject(TicketService);
  tickets = signal<any[]>([]);

  pathToStatus: Record<string, string> = {
    '/ticket/new-ticket': 'OPEN',
    '/ticket/pending': 'PENDING',
    '/ticket/resolved': 'RESOLVE',
    '/ticket/closed': 'CLOSED',
    '/ticket/cancelled': 'CANCELED',
  };

  get currentURL(): string {
    const url = this.router.url;
    return this.pathToStatus[url];
  }

  successMessage = signal('');
  errorMessage = signal('');
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  hasNextPage = signal(false);
  isloading = signal(false);

  ngOnInit(): void {
    this.loadTickets();
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadTickets();
  }

  loadTickets(): void {
    this.isloading.set(true);
    this.ticketService
      .getTicket(this.currentPage(), this.pageSize(), this.currentURL, 1)
      .subscribe({
        next: (res) => {
          this.tickets.set(res.results);
          this.totalElements.set(res.totalElements);
          this.hasNextPage.set(res.hasNextPage);
          this.isloading.set(false);
          console.log(res);
        },
        error: (err) => {
          console.error(err);
          this.isloading.set(false);
        },
      });
  }

  handleSuccess(message: string): void {
    this.successMessage.set(message);
    this.loadTickets();
  }

  handleError(message: string): void {
    this.errorMessage.set(message);
  }

}
