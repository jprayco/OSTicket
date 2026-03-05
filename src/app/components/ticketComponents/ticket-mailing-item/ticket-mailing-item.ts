import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-mailing-item',
  imports: [],
  templateUrl: './ticket-mailing-item.html',
  styleUrl: './ticket-mailing-item.scss',
})
export class TicketMailingItem {
  name = input('');
  email = input('');
}
