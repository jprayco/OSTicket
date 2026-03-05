import { Component, input } from '@angular/core';
import { PriortyBorderTopColor } from "../../../directives/priorty-border-top-color";
import { PriorityTextColor } from "../../../directives/priority-text-color";
import { TitleTextColor } from "../../../directives/title-text-color";
import { ModalButton } from "../../modal/modal-button/modal-button";
import { ModalForm } from "../../modal/modal-form/modal-form";
import { Escalate } from "../escalate/escalate";

@Component({
  selector: 'app-ticket-item-info',
  imports: [PriortyBorderTopColor, PriorityTextColor, TitleTextColor, ModalButton, ModalForm, Escalate],
  templateUrl: './ticket-item-info.html',
  styleUrl: './ticket-item-info.scss',
})
export class TicketItemInfo {
  ticketCode = input('');
  client = input('');
  createdBy = input('');
  createdDate = input('');
  category = input('');
  natureOfProblem = input('');
  classification = input('');
  priority = input('');
  status = input('');
  assignedTo = input('');
  responseTime = input('');
  resolutionTime = input('');
  dueDate = input('');
  title = input('');
  description = input('');
  
}
