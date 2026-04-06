import { Component, inject, input, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import Keycloak from 'keycloak-js';
import { TicketItemInfo } from '../../components/ticketComponents/ticket-item-info/ticket-item-info';
import { TicketItemComment } from '../../components/ticketComponents/ticket-item-comment/ticket-item-comment';
import { TicketItemActivity } from '../../components/ticketComponents/ticket-item-activity/ticket-item-activity';
import { TicketMailingItem } from '../../components/ticketComponents/ticket-mailing-item/ticket-mailing-item';
import { TicketAttachment } from '../../components/ticketComponents/ticket-attachment/ticket-attachment';
import { ModalButton } from '../../components/modal/modal-button/modal-button';
import { ModalForm } from '../../components/modal/modal-form/modal-form';
import { TicketService } from '../../service/api/ticket-service';
import { ActivatedRoute } from '@angular/router';
import { TicketLogs } from '../../service/api/ticket-logs';
import { TicketMailList } from '../../service/api/ticket-mail-list';
import { TicketResponseDTO } from '../../model/api/TicketResponseDTO ';
import { CommentDTO } from '../../model/api/CommentDTO';
import { CommentService } from '../../service/api/comment-service';
import { FormBuilder, Validators } from '@angular/forms';
import { Alert } from "../../components/alert/alert";
import { CreateComment } from '../../components/ticketComponents/actions/create-comment/create-comment';
import { Acknowledge } from '../../components/ticketComponents/actions/acknowledge/acknowledge';
import { AddMailing } from '../../components/ticketComponents/actions/add-mailing/add-mailing';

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
    Alert
],
  templateUrl: './ticket-item-view.html',
  styleUrl: './ticket-item-view.scss',
})
export class TicketItemView {
  private keycloak = inject(Keycloak);
  user_roles: string[] = this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles'] ?? [];
  allowed_user_role = ['Helpdesk'];
  hasAccess(allowedRoles: string[]): boolean {
    return this.user_roles.some((role) => allowedRoles.includes(role));
  }

  successMessage = signal('');
  errorMessage = signal('');
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  hasNextPage = signal(false);
  isloading = signal(false);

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
    this.commentService.getCommentByTicketId(this.currentPage(), this.pageSize(), id).subscribe({
      next: (res) => {
        this.comments.set(res.results);
        console.log('comments : ', res);
      },
      error: (err) => console.error(err),
    });
  }

  handleSuccess(message: string): void {
    this.successMessage.set(message);
    this.loadTicket(this.ticketId());
    this.loadComments(this.ticketId());
    this.loadTicketMailList(this.ticketId());
    this.loadTicketLogs(this.ticketId());
  }

  handleError(message: string): void {
    this.errorMessage.set(message);
  }
}
