import { Component, input } from '@angular/core';
import { CommentDTO } from '../../../model/api/CommentDTO';
import { DatePipe } from '@angular/common';
import { FormatTextLinePipe } from '../../../pipe/format-text-line-pipe';
import { TicketAttachment } from "../ticket-attachment/ticket-attachment";

@Component({
  selector: 'app-ticket-item-comment',
  imports: [DatePipe, FormatTextLinePipe, TicketAttachment],
  templateUrl: './ticket-item-comment.html',
  styleUrl: './ticket-item-comment.scss',
})
export class TicketItemComment {
 comment = input.required<CommentDTO | null>(); 
}
