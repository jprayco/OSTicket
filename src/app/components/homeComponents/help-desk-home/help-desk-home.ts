import { Component } from '@angular/core';
import { Layout } from '../../layout/layout';
import { TicketCards } from '../ticket-cards/ticket-cards';
import { TicketCard } from '../../ticketComponents/ticket-card/ticket-card';
import { SlaChart } from "../../Charts/sla-chart/sla-chart";
import { ConsultantChart } from "../../Charts/consultant-chart/consultant-chart";

@Component({
  selector: 'app-help-desk-home',
  imports: [Layout, TicketCards, TicketCard, SlaChart, ConsultantChart],
  templateUrl: './help-desk-home.html',
  styleUrl: './help-desk-home.scss',
})
export class HelpDeskHome {

}
