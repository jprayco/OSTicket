import { Component, input } from '@angular/core';
import { TicketResponseDTO } from '../../../model/api/TicketResponseDTO ';
import { toDateKey } from '../../../service/util/to-date-key.util';
import { TicketCard } from '../../ticketComponents/ticket-card/ticket-card';
import { closeModal } from '../../../service/util/close-modal.util';

@Component({
  selector: 'app-ticket-list',
  imports: [TicketCard],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss',
})
export class TicketList {
  tickets = input<TicketResponseDTO[]>([]);
  modalId = input<string>('');
  private today = new Date();
  todayKey = toDateKey(this.today);

  key(date: Date | string): string {
    return toDateKey(date instanceof Date ? date : new Date(date));
  }

  ngOnInit() {
    console.log('tl', this.tickets());
  }

  _closeModal(id: string): void {
    console.log('close', id);
    closeModal(id);
  }
}
