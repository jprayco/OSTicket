import { Component, inject, input, output, signal } from '@angular/core';
import { PriortyBorderTopColor } from '../../../directives/priorty-border-top-color';
import { PriorityTextColor } from '../../../directives/priority-text-color';
import { TitleTextColor } from '../../../directives/title-text-color';
import { ModalButton } from '../../modal/modal-button/modal-button';
import { ModalForm } from '../../modal/modal-form/modal-form';
import { Escalate } from '../actions/escalate/escalate';
import { DatePipe } from '@angular/common';
import { TicketResponseDTO } from '../../../model/api/TicketResponseDTO ';
import { MinutesToDurationPipePipe } from '../../../pipe/minutes-to-duration-pipe-pipe';
import { TicketAttachment } from '../ticket-attachment/ticket-attachment';
import { StatusTextColor } from '../../../directives/status-text-color';
import { TicketService } from '../../../service/api/ticket-service';
import { Cancel } from '../actions/cancel/cancel';
import { Close } from '../actions/close/close';
import Keycloak from 'keycloak-js';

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
    Cancel,
    Close,
  ],
  templateUrl: './ticket-item-info.html',
  styleUrl: './ticket-item-info.scss',
})
export class TicketItemInfo {
  ticket = input.required<TicketResponseDTO | null>();
  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  private keycloak = inject(Keycloak);
  user_roles: string[] = this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles'] ?? [];
}
