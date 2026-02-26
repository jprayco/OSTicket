import { Component } from '@angular/core';
import { Layout } from '../../layout/layout';
import { TicketCards } from '../ticket-cards/ticket-cards';
import { TicketCard } from '../../ticketComponents/ticket-card/ticket-card';

@Component({
  selector: 'app-consultant-home',
  imports: [Layout, TicketCards, TicketCard],
  templateUrl: './consultant-home.html',
  styleUrl: './consultant-home.scss',
})
export class ConsultantHome {

}
