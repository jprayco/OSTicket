import { Component, inject } from '@angular/core';
import { Layout } from "../../components/layout/layout";
import { TicketItem } from "../../components/ticketComponents/ticket-item/ticket-item";
import { TicketNav } from "../../components/ticketComponents/ticket-nav/ticket-nav";
import { ActionNav } from "../../components/action-nav/action-nav";
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-ticket',
  imports: [Layout, TicketItem, TicketNav, ActionNav],
  templateUrl: './ticket.html',
  styleUrl: './ticket.scss',
})
export class Ticket {
    private fb = inject(FormBuilder);
}
