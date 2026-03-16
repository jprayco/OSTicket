import { SlicePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-attachment',
  imports: [SlicePipe],
  templateUrl: './ticket-attachment.html',
  styleUrl: './ticket-attachment.scss',
})
export class TicketAttachment {
  filename = input('')
  url = input('');
}
