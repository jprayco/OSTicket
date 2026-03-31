import { Component, inject, input } from '@angular/core';
import { TicketCard } from '../ticket-card/ticket-card';
import { DatePipe, NgClass } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PriortyBorderTopColor } from '../../../directives/priorty-border-top-color';
import { PriorityTextColor } from '../../../directives/priority-text-color';
import { TitleTextColor } from '../../../directives/title-text-color';
import { StatusTextColor } from '../../../directives/status-text-color';

@Component({
  selector: 'app-ticket-item',
  imports: [
    RouterLink,
    PriortyBorderTopColor,
    PriorityTextColor,
    TitleTextColor,
    DatePipe,
    StatusTextColor,
  ],
  templateUrl: './ticket-item.html',
  styleUrl: './ticket-item.scss',
})
export class TicketItem {
  priority = input('Low');
  title = input('Server Down');
  client = input('DOT');
  dueDate = input('March 3, 2016');
  createdDate = input('March 3, 2016');
  updatedDate = input('March 3, 2016');
  status = input('PASS');
  ticketNumber = input('DOT-1');
  ticketClass = input('Incident');
  ticketStatus = input('Open');
  ticketDescription = input('Open');
  createdBy = input('John Doe');
  route = inject(ActivatedRoute);
  ticketId = input<number>();

  constructor(public router: Router) {}
}
