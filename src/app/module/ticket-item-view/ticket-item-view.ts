import { Component, inject, input, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { NgClass } from '@angular/common';
import { TicketItemInfo } from '../../components/ticketComponents/ticket-item-info/ticket-item-info';
import { TicketItemComment } from '../../components/ticketComponents/ticket-item-comment/ticket-item-comment';
import { TicketItemActivity } from '../../components/ticketComponents/ticket-item-activity/ticket-item-activity';
import { TicketMailingItem } from '../../components/ticketComponents/ticket-mailing-item/ticket-mailing-item';
import { TicketAttachment } from '../../components/ticketComponents/ticket-attachment/ticket-attachment';
import { ModalButton } from '../../components/modal/modal-button/modal-button';
import { ModalForm } from '../../components/modal/modal-form/modal-form';
import { CreateComment } from '../../components/ticketComponents/create-comment/create-comment';
import { Acknowledge } from '../../components/ticketComponents/acknowledge/acknowledge';
import { AddMailing } from '../../components/ticketComponents/add-mailing/add-mailing';
import { TicketService } from '../../service/api/ticket-service';
import { ActivatedRoute } from '@angular/router';
import { TicketLogs } from '../../service/api/ticket-logs';
import { TicketMailList } from '../../service/api/ticket-mail-list';
import { TicketResponseDTO } from '../../model/api/TicketResponseDTO ';
import { CommentDTO } from '../../model/api/CommentDTO';
import { CommentService } from '../../service/api/comment-service';

@Component({
  selector: 'app-ticket-item-view',
  imports: [
    Layout,
    TicketItemInfo,
    TicketItemComment,
    TicketItemActivity,
    TicketMailingItem,
    TicketAttachment,
    ModalButton,
    ModalForm,
    CreateComment,
    Acknowledge,
    AddMailing,
  ],
  templateUrl: './ticket-item-view.html',
  styleUrl: './ticket-item-view.scss',
})
export class TicketItemView {
  status = input('Open');

  ticketService = inject(TicketService);
  ticketLogService = inject(TicketLogs);
  ticketMailListService = inject(TicketMailList);
  commentService = inject(CommentService);
  private route = inject(ActivatedRoute);
  ticket = signal<TicketResponseDTO | null>(null);
  ticketLogs = signal<any>(null);
  ticketMailList = signal<any>(null);
  ticketId = signal<number>(0);
  comments = signal<CommentDTO[]>([]);

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.ticketId.set(id);
    this.loadTicket(id);
    this.loadTicketLogs(id);
    this.loadTicketMailList(id);
    this.loadComments(id);
  }

  loadTicket(id: number): void {
    this.ticketService.getTicketById(id).subscribe({
      next: (res) => {
        this.ticket.set(res);
        console.log('ticket 2', res);
      },
      error: (err) => console.error(err),
    });
  }

  loadTicketLogs(id: number): void {
    this.ticketLogService.getByTicketId(id).subscribe({
      next: (res) => {
        this.ticketLogs.set(res);
        console.log('ticket 2', res);
      },
      error: (err) => console.error(err),
    });
  }

  loadTicketMailList(id: number): void {
    this.ticketMailListService.getTicketMailList(id).subscribe({
      next: (res) => {
        this.ticketMailList.set(res);
        console.log('ticket 2', res);
      },
      error: (err) => console.error(err),
    });
  }

  loadComments(id: number): void {
    this.commentService.getCommentByTicketId(id).subscribe({
      next: (res) => {
        this.comments.set(res);
        console.log('comments : ', res);
      },
      error: (err) => console.error(err),
    });
  }
}
