import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Layout } from '../../layout/layout';
import { TicketCards } from '../ticket-cards/ticket-cards';
import { TicketCard } from '../../ticketComponents/ticket-card/ticket-card';
import { SlaChart } from '../../Charts/sla-chart/sla-chart';
import { ConsultantChart } from '../../Charts/consultant-chart/consultant-chart';
import { TicketService } from '../../../service/api/ticket-service';

@Component({
  selector: 'app-help-desk-home',
  imports: [Layout, TicketCards, TicketCard, SlaChart, ConsultantChart],
  templateUrl: './help-desk-home.html',
  styleUrl: './help-desk-home.scss',
})
export class HelpDeskHome {
  ticketService = inject(TicketService);
  newTicket = signal<number>(0); // ✅ number not string
  pending = signal<number>(0);
  resolved = signal<number>(0);
  closed = signal<number>(0);

  ngOnInit(): void {
    this.loadTicketCount();
  }

  loadTicketCount(): void {
    this.countTicket('OPEN', this.newTicket);
    this.countTicket('PENDING', this.pending);
    this.countTicket('RESOLVE', this.resolved);
    this.countTicket('CLOSED', this.closed);
  }

  countTicket(status: string, item: WritableSignal<number>): void {
    this.ticketService.countTicket(status).subscribe({
      next: (res) => {
        console.log(res);
        item.set(res);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
