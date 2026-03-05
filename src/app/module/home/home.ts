import { Component, inject } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { TicketCards } from '../../components/homeComponents/ticket-cards/ticket-cards';
import { TicketCard } from '../../components/ticketComponents/ticket-card/ticket-card';
import { ConsultantHome } from '../../components/homeComponents/consultant-home/consultant-home';
import { HelpDeskHome } from '../../components/homeComponents/help-desk-home/help-desk-home';
import Keycloak from 'keycloak-js';
import { AdminHome } from "../../components/homeComponents/admin-home/admin-home";
import { ClientHome } from "../../components/homeComponents/client-home/client-home";

@Component({
  selector: 'app-home',
  imports: [Layout, TicketCards, TicketCard, ConsultantHome, HelpDeskHome, AdminHome, ClientHome],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private keycloak = inject(Keycloak);
  user_role= this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles']?.[0] ?? [];
  ngOnInit() {
    console.log(this.keycloak.token)
    console.log(this.keycloak.tokenParsed);
    console.log(this.user_role)
  }
}
