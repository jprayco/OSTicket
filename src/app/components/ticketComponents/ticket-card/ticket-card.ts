import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-card',
  imports: [NgClass],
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

  setPriorityColor(): string {
    switch(this.priority()) {
      case 'Low': return 'text-success';
      case 'Medium': return 'text-warning';
      case 'High': return 'text-danger';
      case 'Very High': return 'text-danger';
      default: return 'text-secondary';
    }
  }
}
