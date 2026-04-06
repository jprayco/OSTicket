import { Component, inject, input, output } from '@angular/core';
import { TicketResponseDTO } from '../../../../model/api/TicketResponseDTO ';
import { TicketService } from '../../../../service/api/ticket-service';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-cancel',
  imports: [],
  templateUrl: './cancel.html',
  styleUrl: './cancel.scss',
})
export class Cancel {
  ticketService = inject(TicketService);
  ticket = input.required<TicketResponseDTO | null>();

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  cancelTicket() {
    const payload = {
      id: this.ticket()?.id,
      status: 'CANCELED',
    };

    console.log(payload);
    closeModal('cancel');
    this.onLoading.emit(true);

    this.ticketService.updateStatus(payload).subscribe({
      next: (res) => {
        this.onSuccess.emit('Ticket Cancelled!');
        this.onLoading.emit(false);
      },
      error: (err) => {
        this.onError.emit('Failed to cancel ticket. Please try again.');
        this.onLoading.emit(false);
      },
    });
  }
}
