import { Component, inject } from '@angular/core';
import { SidebarItem } from '../sidebar-item/sidebar-item';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  private keycloak = inject(Keycloak);
  user_roles: string[] = this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles'] ?? [];

  nav_ticket_user_role = ['Consultant', 'Helpdesk', 'Client'];
  nav_crticket_user_role = ['Consultant', 'Helpdesk', 'Client'];
  nav_client_user_role = ['Admin', 'Helpdesk'];
  nav_reports_user_role = ['Admin', 'Helpdesk'];
  nav_ticket_settings_user_role = ['Admin'];
  nav_logs_user_role = ['Admin'];

  hasAccess(allowedRoles: string[]): boolean {
    return this.user_roles.some(role => allowedRoles.includes(role));
  }

  ngOnInit() {
    console.log('Roles:', this.user_roles);
  }
}
