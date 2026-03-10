import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getTicket(page: number = 0, size: number = 1) {
    return this.http.get<any>(`${this.API_URL}/ticket`, {
      params: { page, size },
    });
  }
}
