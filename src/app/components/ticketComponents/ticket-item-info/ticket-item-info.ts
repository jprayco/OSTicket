import { Component, input } from '@angular/core';
import { PriortyBorderTopColor } from '../../../directives/priorty-border-top-color';
import { PriorityTextColor } from '../../../directives/priority-text-color';
import { TitleTextColor } from '../../../directives/title-text-color';
import { ModalButton } from '../../modal/modal-button/modal-button';
import { ModalForm } from '../../modal/modal-form/modal-form';
import { Escalate } from '../escalate/escalate';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-ticket-item-info',
  imports: [
    PriortyBorderTopColor,
    PriorityTextColor,
    TitleTextColor,
    ModalButton,
    ModalForm,
    Escalate,
    DatePipe
  ],
  templateUrl: './ticket-item-info.html',
  styleUrl: './ticket-item-info.scss',
})
export class TicketItemInfo {
  ticketId = input<number>();
  ticketCode = input.required<string>();
  priority = input.required<string>();
  title = input.required<string>();
  description = input.required<string>();
  client = input.required<string>();
  createdBy = input.required<string>();
  createdDate = input.required<string>();
  category = input.required<string>();
  natureOfProblem = input.required<string>();
  classification = input.required<string>();
  status = input.required<string>(); // 👈 this was missing
  assignedTo = input.required<string>();
  responseTime = input.required<string>();
  resolutionTime = input.required<string>();
  dueDate = input.required<string>();
}
