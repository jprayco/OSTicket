import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-item-comment',
  imports: [],
  templateUrl: './ticket-item-comment.html',
  styleUrl: './ticket-item-comment.scss',
})
export class TicketItemComment {
  username = input('');
  createdDate = input('');
  ticketTag = input('');
  description = input('');
  note = input('');
}
