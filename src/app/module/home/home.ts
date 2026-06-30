import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { TicketCards } from '../../components/homeComponents/ticket-cards/ticket-cards';
import { TicketCard } from '../../components/ticketComponents/ticket-card/ticket-card';
import { ConsultantHome } from '../../components/homeComponents/consultant-home/consultant-home';
import { HelpDeskHome } from '../../components/homeComponents/help-desk-home/help-desk-home';
import Keycloak from 'keycloak-js';
import { AdminHome } from '../../components/homeComponents/admin-home/admin-home';
import { ClientHome } from '../../components/homeComponents/client-home/client-home';
import { TicketService } from '../../service/api/ticket-service';
import { SlaOverview } from '../../components/reports/sla-overview/sla-overview';
import { ConsultantPendingTickets } from '../../components/reports/consultant-pending-tickets/consultant-pending-tickets';
import { TicketResponseDTO } from '../../model/api/TicketResponseDTO ';

@Component({
  selector: 'app-home',
  imports: [Layout, TicketCards, TicketCard, SlaOverview, ConsultantPendingTickets],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private keycloak = inject(Keycloak);
  user_role = this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles']?.[0] ?? [];

  ticketService = inject(TicketService);
  newTicket = signal<number>(0); // ✅ number not string
  pending = signal<number>(0);
  resolved = signal<number>(0);
  closed = signal<number>(0);
  topPrioTickets = signal<TicketResponseDTO[]>([]);
  lowPrioTickets = signal<TicketResponseDTO[]>([]);

  ngOnInit(): void {
    this.loadTicketCount();
    this.loadUpcommingDueTickets('ASC', this.topPrioTickets);
    this.loadUpcommingDueTickets('DESC', this.lowPrioTickets)
  }

  loadTicketCount(): void {
    this.countTicket('OPEN', this.newTicket);
    this.countTicket('PENDING', this.pending);
    this.countTicket('RESOLVE', this.resolved);
    this.countTicket('CLOSED', this.closed);
  }

  loadUpcommingDueTickets(direction: string, target: WritableSignal<any[]>): void {
    this.ticketService.topdueTickets(direction).subscribe({
      next: (res) => {
        target.set(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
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
