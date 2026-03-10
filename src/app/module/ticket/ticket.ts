import { Component, inject, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { TicketItem } from '../../components/ticketComponents/ticket-item/ticket-item';
import { TicketNav } from '../../components/ticketComponents/ticket-nav/ticket-nav';
import { ActionNav } from '../../components/action-nav/action-nav';
import { FormBuilder } from '@angular/forms';
import { TicketService } from '../../service/api/ticket-service';
import { Pagination } from '../../components/pagination/pagination';

@Component({
  selector: 'app-ticket',
  imports: [Layout, TicketItem, TicketNav, ActionNav, Pagination],
  templateUrl: './ticket.html',
  styleUrl: './ticket.scss',
})
export class Ticket {
  private fb = inject(FormBuilder);
  ticketService = inject(TicketService);
  tickets = signal<any[]>([]);

  successMessage = signal('');
  errorMessage = signal('');
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  hasNextPage = signal(false);
  isloading = signal(false);

  /* form = this.fb.group({
    companyCode: ['', [Validators.required, Validators.minLength(3)]],
    companyName: ['', Validators.required],
    contractStart: ['', Validators.required],
    contractEnd: ['', Validators.required],
  }); */

  ngOnInit(): void {
    this.loadTickets();
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketService.getTicket(this.currentPage(), this.pageSize()).subscribe({
      next: (res) => {
        this.tickets.set(res.results);
        this.totalElements.set(res.totalElements);
        this.hasNextPage.set(res.hasNextPage);
        console.log(res);
      },
      error: (err) => console.error(err),
    });
  }
}
