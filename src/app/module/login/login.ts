import { Component, inject } from '@angular/core';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private keycloak = inject(Keycloak); // ← inject directly, no custom service needed

  username = this.keycloak.tokenParsed?.['preferred_username'];

  logout() {
    this.keycloak.logout({ redirectUri: 'http://localhost:4200' });
  }
}
