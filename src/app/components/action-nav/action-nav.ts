import { Component } from '@angular/core';
import { ModalButton } from "../modal/modal-button/modal-button";
import { ModalForm } from "../modal/modal-form/modal-form";
import { TicketForm } from "../ticketComponents/ticket-form/ticket-form";

@Component({
  selector: 'app-action-nav',
  imports: [ModalButton, ModalForm, TicketForm],
  templateUrl: './action-nav.html',
  styleUrl: './action-nav.scss',
})
export class ActionNav {

}
