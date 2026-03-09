import { Component, inject, input, output, signal } from '@angular/core';
import { ModalButton } from '../modal/modal-button/modal-button';
import { ModalForm } from '../modal/modal-form/modal-form';
import { TicketForm } from '../ticketComponents/ticket-form/ticket-form';
import { Router } from '@angular/router';
import { ClientForm } from '../clientComponents/client-form/client-form';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-action-nav',
  imports: [ModalButton, ModalForm, TicketForm, ClientForm],
  templateUrl: './action-nav.html',
  styleUrl: './action-nav.scss',
})
export class ActionNav {
  router = inject(Router);
  currentPage = this.router.url;

  form = input.required<FormGroup>();
  submit = output();

  isClient() {
    if (this.currentPage === '/client') {
      return true;
    } else {
      return false;
    }
  }
}
