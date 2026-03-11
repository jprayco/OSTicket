import { Component, inject, input } from '@angular/core';
import { TicketCard } from '../ticket-card/ticket-card';
import { DatePipe, NgClass } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PriortyBorderTopColor } from '../../../directives/priorty-border-top-color';
import { PriorityTextColor } from '../../../directives/priority-text-color';
import { TitleTextColor } from '../../../directives/title-text-color';

@Component({
  selector: 'app-ticket-item',
  imports: [
    TicketCard,
    NgClass,
    RouterLink,
    PriortyBorderTopColor,
    PriorityTextColor,
    TitleTextColor,
    DatePipe
  ],
  templateUrl: './ticket-item.html',
  styleUrl: './ticket-item.scss',
})
export class TicketItem {
  priority = input('Low');
  title = input('Server Down');
  client = input('DOT');
  failingDate = input('March 3, 2016');
  createdDate = input('March 3, 2016');
  ticketNumber = input('DOT-1');
  ticketClass = input('Incident');
  ticketStatus = input('Open');
  ticketDescription = input('Open');
  createdBy = input('John Doe');
  route = inject(ActivatedRoute);
  ticketId = input<number>(); 

}
