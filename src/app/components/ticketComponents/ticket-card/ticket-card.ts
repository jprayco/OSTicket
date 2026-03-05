import { Component, input } from '@angular/core';
import { PriorityTextColor } from "../../../directives/priority-text-color";

@Component({
  selector: 'app-ticket-card',
  imports: [ PriorityTextColor],
  templateUrl: './ticket-card.html',
  styleUrl: './ticket-card.scss',
})
export class TicketCard {
  priority = input('');
  title = input('');
  client = input('');
  failingDate = input('');
  ticketNumber = input('');
  ticketClass = input('')
  ticketStatus = input('')

}
