import { Component } from '@angular/core';
import { Layout } from "../../layout/layout";
import { TicketCards } from "../ticket-cards/ticket-cards";
import { TicketCard } from "../../ticketComponents/ticket-card/ticket-card";

@Component({
  selector: 'app-admin-home',
  imports: [Layout, TicketCards],
  templateUrl: './admin-home.html',
  styleUrl: './admin-home.scss',
})
export class AdminHome {

}
