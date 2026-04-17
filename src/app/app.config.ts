import { ApplicationConfig, effect, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  provideKeycloak,
  withAutoRefreshToken,
  AutoRefreshTokenService,
  UserActivityService,
  includeBearerTokenInterceptor,
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
  KEYCLOAK_EVENT_SIGNAL,
  KeycloakEventType,
} from 'keycloak-angular';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { environment as env } from '../environments/environment';

import { ChatService } from './service/api/chat-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([includeBearerTokenInterceptor])),
    {
      provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
      useValue: [
        {
          urlPattern: new RegExp(`^${env.apiUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(/.*)?$`),
          httpMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        },
      ],
    },
    provideKeycloak({
      config: {
        url: `${env.authUrl}/auth`,
        realm: 'os-ticket',
        clientId: 'web',
      },
      initOptions: {
        onLoad: 'login-required',
        redirectUri: window.location.href,
      },
      features: [
        withAutoRefreshToken({
          onInactivityTimeout: 'logout',
          sessionTimeout: 60000,
        }),
      ],
      providers: [AutoRefreshTokenService, UserActivityService],
    }),
    provideAppInitializer(() => {
      const keycloakSignal = inject(KEYCLOAK_EVENT_SIGNAL);
      const chatService = inject(ChatService);

      effect(() => {
        const event = keycloakSignal();
        if (
          event.type === KeycloakEventType.TokenExpired ||
          event.type === KeycloakEventType.AuthLogout
        ) {
          chatService.clearSession();
        }
      });
    }),
  ],
};
