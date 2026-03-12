import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-item-activity',
  imports: [DatePipe],
  templateUrl: './ticket-item-activity.html',
  styleUrl: './ticket-item-activity.scss',
})
export class TicketItemActivity {
  date = input('');
  descripton = input('');
  name = input('');
}
