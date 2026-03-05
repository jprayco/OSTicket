import { Component } from '@angular/core';
import { TicketAttachment } from "../ticket-attachment/ticket-attachment";

@Component({
  selector: 'app-create-attachment',
  imports: [TicketAttachment],
  templateUrl: './create-attachment.html',
  styleUrl: './create-attachment.scss',
})
export class CreateAttachment {

}
