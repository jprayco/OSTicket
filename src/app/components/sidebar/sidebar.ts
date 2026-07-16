import { Component, inject } from '@angular/core';
import { SidebarItem } from '../sidebar-item/sidebar-item';
import Keycloak from 'keycloak-js';
import { SidebarBtnCollapse } from '../sidebar-btn-collapse/sidebar-btn-collapse';

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem, SidebarBtnCollapse],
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
  nav_user_management_user_role = ['Admin'];

  hasAccess(allowedRoles: string[]): boolean {
    return this.user_roles.some((role) => allowedRoles.includes(role));
  }

  collapseState: Record<string, boolean> = {
    ticket: false,
    'cr-ticket': false,
  };

  ngOnInit() {
    console.log('Roles:', this.user_roles);
    const saved = localStorage.getItem('sidebarCollapse');
    if (saved) {
      this.collapseState = JSON.parse(saved);
    }
  }

  toggleCollapse(id: string) {
    this.collapseState[id] = !this.collapseState[id];
    localStorage.setItem('sidebarCollapse', JSON.stringify(this.collapseState));
  }

  isOpen(id: string): boolean {
    return this.collapseState[id] ?? true;
  }
}
