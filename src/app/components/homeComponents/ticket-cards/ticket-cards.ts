import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-cards-header',
  imports: [NgClass],
  templateUrl: './ticket-cards.html',
  styleUrl: './ticket-cards.scss',
})
export class TicketCards {
  name = input('');
  ticketCount = input('');
  cardColor = input('');
}
