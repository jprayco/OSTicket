import { Component, inject, input, output } from '@angular/core';
import { TicketService } from '../../../../service/api/ticket-service';
import { TicketResponseDTO } from '../../../../model/api/TicketResponseDTO ';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-close',
  imports: [],
  templateUrl: './close.html',
  styleUrl: './close.scss',
})
export class Close {
  ticketService = inject(TicketService);
  ticket = input.required<TicketResponseDTO | null>();

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  closeTicket() {
    const payload = {
      id: this.ticket()?.id,
      status: 'CLOSED',
    };

    console.log(payload);
    closeModal('close');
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
