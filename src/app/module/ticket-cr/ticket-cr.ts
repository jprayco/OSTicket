import { Component } from '@angular/core';
import { Layout } from "../../components/layout/layout";
import { TicketNav } from "../../components/ticketComponents/ticket-nav/ticket-nav";
import { TicketItem } from "../../components/ticketComponents/ticket-item/ticket-item";
import { ActionNav } from "../../components/action-nav/action-nav";

@Component({
  selector: 'app-ticket-cr',
  imports: [Layout, TicketNav, TicketItem, ActionNav],
  templateUrl: './ticket-cr.html',
  styleUrl: './ticket-cr.scss',
})
export class TicketCr {

}
