import { Component, inject, input, output, signal } from '@angular/core';
import { ModalButton } from '../modal/modal-button/modal-button';
import { ModalForm } from '../modal/modal-form/modal-form';
import { Router } from '@angular/router';
import { ClientForm } from '../clientComponents/client-form/client-form';
import { FormGroup } from '@angular/forms';
import Keycloak from 'keycloak-js';
import { CreateTicket } from '../ticketComponents/actions/create-ticket/create-ticket';
import { UserForm } from "../userManagementComponents/user-form/user-form";

@Component({
  selector: 'app-action-nav',
  imports: [ModalButton, ModalForm, ClientForm, CreateTicket, UserForm],
  templateUrl: './action-nav.html',
  styleUrl: './action-nav.scss',
})
export class ActionNav {
  router = inject(Router);
  private keycloak = inject(Keycloak);
  currentPage = this.router.url;

  user_roles: string[] = this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles'] ?? [];

  form = input<FormGroup>();
  submit = output();
  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  has_create_ticket_roles = ['Helpdesk', 'Client'];

  isCurrentPageClient() {
    if (this.currentPage === '/client') {
      return true;
    } else {
      return false;
    }
  }

  isCurrentPageUM() {
    if (this.currentPage === '/user-management') {
      return true;
    } else {
      return false;
    }
  }

  hasAccess(allowedRoles: string[]): boolean {
    return this.user_roles.some((role) => allowedRoles.includes(role));
  }
}
