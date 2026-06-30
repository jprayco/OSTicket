import { Component, inject, input } from '@angular/core';
import { PriorityTextColor } from '../../../directives/priority-text-color';
import { TicketResponseDTO } from '../../../model/api/TicketResponseDTO ';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { closeModal } from '../../../service/util/close-modal.util';

@Component({
  selector: 'app-ticket-card',
  imports: [PriorityTextColor, DatePipe, RouterLink],
  templateUrl: './ticket-card.html',
  styleUrl: './ticket-card.scss',
})
export class TicketCard {
  ticket = input<TicketResponseDTO>();
  cardWidth = input<number>(300);
  route = inject(ActivatedRoute);
  modalId = input<string>('');

  constructor(public router: Router) {}

  _closeModal(id: string): void {
    console.log('close', id);
    closeModal(id);
  }
}
