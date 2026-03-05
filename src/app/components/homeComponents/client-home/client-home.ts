import { Component } from '@angular/core';
import { Layout } from "../../layout/layout";
import { TicketCards } from "../ticket-cards/ticket-cards";
import { TicketCard } from "../../ticketComponents/ticket-card/ticket-card";

@Component({
  selector: 'app-client-home',
  imports: [Layout, TicketCards, TicketCard],
  templateUrl: './client-home.html',
  styleUrl: './client-home.scss',
})
export class ClientHome {

}
