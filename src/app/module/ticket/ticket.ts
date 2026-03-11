import { Component, inject, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { TicketItem } from '../../components/ticketComponents/ticket-item/ticket-item';
import { TicketNav } from '../../components/ticketComponents/ticket-nav/ticket-nav';
import { ActionNav } from '../../components/action-nav/action-nav';
import { FormBuilder, Validators } from '@angular/forms';
import { TicketService } from '../../service/api/ticket-service';
import { Pagination } from '../../components/pagination/pagination';
import { Loading } from '../../components/loading/loading';
import { closeModal } from '../../service/util/close-modal.util';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ticket',
  imports: [Layout, TicketItem, TicketNav, ActionNav, Pagination, Loading],
  templateUrl: './ticket.html',
  styleUrl: './ticket.scss',
})
export class Ticket {
  router = inject(Router);
  private fb = inject(FormBuilder);
  ticketService = inject(TicketService);
  tickets = signal<any[]>([]);

  pathToStatus: Record<string, string> = {
    '/ticket/new-ticket': 'OPEN',
    '/ticket/pending': 'PENDING',
    '/ticket/resolved': 'RESOLVE',
    '/ticket/closed': 'CLOSED',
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

  form = this.fb.group({
    company: ['', Validators.required],
    category: ['', Validators.required],
    natureOfProblems: ['', Validators.required],
    classification: ['', Validators.required],
    title: ['', Validators.required],
    description: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadTickets();
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketService.getTicket(this.currentPage(), this.pageSize(), this.currentURL).subscribe({
      next: (res) => {
        this.tickets.set(res.results);
        this.totalElements.set(res.totalElements);
        this.hasNextPage.set(res.hasNextPage);
        console.log(res);
      },
      error: (err) => console.error(err),
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log(this.form.getRawValue());
    const raw = this.form.getRawValue();

    const payload = {
      company: { id: raw.company },
      category: { id: raw.category },
      natureOfProblems: { id: raw.natureOfProblems },
      classification: { id: raw.classification },
      title: raw.title,
      description: raw.description,
    };

    console.log('payload : ', payload);
    this.isloading.set(true);
    closeModal('create-ticket');

    this.ticketService.createTicket(payload).subscribe({
      next: (res) => {
        this.successMessage.set('Ticket created successfully!');
        this.form.reset();
        this.loadTickets();
        this.isloading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Failed to create ticket. Please try again.');
      },
    });
  }
}
