import { Component, input } from '@angular/core';
import { TicketNavItem } from "../ticket-nav-item/ticket-nav-item";

@Component({
  selector: 'app-ticket-nav',
  imports: [TicketNavItem],
  templateUrl: './ticket-nav.html',
  styleUrl: './ticket-nav.scss',
})
export class TicketNav {
  currentPage = input('');
}
