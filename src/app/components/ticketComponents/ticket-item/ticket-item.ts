import { Component, input } from '@angular/core';
import { TicketCard } from '../ticket-card/ticket-card';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-ticket-item',
  imports: [TicketCard, NgClass],
  templateUrl: './ticket-item.html',
  styleUrl: './ticket-item.scss',
})
export class TicketItem {
  priority = input('Low');
  title = input('Server Down');
  client = input('DOT');
  failingDate = input('March 3, 2016');
  ticketNumber = input('DOT-1');
  ticketClass = input('Incident');
  ticketStatus = input('Open');
  ticketDescription = input('Open');

  setPriorityColor(): string {
    switch (this.priority()) {
      case 'Low':
        return 'text-success';
      case 'Medium':
        return 'text-warning';
      case 'High':
        return 'text-danger';
      case 'Very High':
        return 'text-danger';
      default:
        return 'text-secondary';
    }
  }

    setPriorityColorTitle(): string {
    switch (this.priority()) {
      case 'Very High':
        return 'text-danger';
      default:
        return 'text-dark';
    }
  }

    setPriorityColorBorder(): string {
    switch (this.priority()) {
      case 'Low':
        return 'border-top-green';
      case 'Medium':
        return 'border-top-yellow';
      case 'High':
        return 'border-top-red';
      case 'Very High':
        return 'border-top-very-red';
      default:
        return 'border-top-green';
    }
  }
}
