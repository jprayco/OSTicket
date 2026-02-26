import { Component } from '@angular/core';
import { Layout } from "../../components/layout/layout";
import { TicketCards } from "../../components/homeComponents/ticket-cards/ticket-cards";
import { TicketCard } from '../../components/ticketComponents/ticket-card/ticket-card';
import { ConsultantHome } from "../../components/homeComponents/consultant-home/consultant-home";
import { HelpDeskHome } from "../../components/homeComponents/help-desk-home/help-desk-home";

@Component({
  selector: 'app-home',
  imports: [Layout, TicketCards, TicketCard, ConsultantHome, HelpDeskHome],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
