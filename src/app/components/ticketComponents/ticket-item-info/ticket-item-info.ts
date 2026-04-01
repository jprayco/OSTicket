import { Component, inject, input, output } from '@angular/core';
import { PriortyBorderTopColor } from '../../../directives/priorty-border-top-color';
import { PriorityTextColor } from '../../../directives/priority-text-color';
import { TitleTextColor } from '../../../directives/title-text-color';
import { ModalButton } from '../../modal/modal-button/modal-button';
import { ModalForm } from '../../modal/modal-form/modal-form';
import { Escalate } from '../escalate/escalate';
import { DatePipe } from '@angular/common';
import { TicketResponseDTO } from '../../../model/api/TicketResponseDTO ';
import { MinutesToDurationPipePipe } from '../../../pipe/minutes-to-duration-pipe-pipe';
import { TicketAttachment } from '../ticket-attachment/ticket-attachment';
import { StatusTextColor } from '../../../directives/status-text-color';
import { TicketService } from '../../../service/api/ticket-service';

@Component({
  selector: 'app-ticket-item-info',
  imports: [
    PriortyBorderTopColor,
    PriorityTextColor,
    TitleTextColor,
    ModalButton,
    ModalForm,
    Escalate,
    DatePipe,
    MinutesToDurationPipePipe,
    TicketAttachment,
    StatusTextColor,
  ],
  templateUrl: './ticket-item-info.html',
  styleUrl: './ticket-item-info.scss',
})
export class TicketItemInfo {
  ticketService = inject(TicketService);
  ticket = input.required<TicketResponseDTO | null>();

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  closeTicket() {
    const payload = {
      id: this.ticket()?.id,
      status: "CLOSED",
    };

    console.log(payload);
    this.onLoading.emit(true);

    this.ticketService.updateStatus(payload).subscribe({
      next: (res) => {
        this.onSuccess.emit('Comment Posted!');
        this.onLoading.emit(false);
      },
      error: (err) => {
        this.onError.emit('Failed to add comment. Please try again.');
        this.onLoading.emit(false);
      },
    });
  }
}
