import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { getRequestParams } from '../util/request-params.util';
import { from, Observable, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getTicket(page: number = 0, size: number = 1, status: string, classification: number) {
    return this.http.get<any>(`${this.API_URL}/ticket`, {
      params: { page, size, status, classification },
    });
  }

  getTicketById(id: number) {
    return this.http.get<any>(`${this.API_URL}/ticket/${id}`);
  }

  createTicket(formData: FormData): Observable<any> {
    return this.http.post(`${this.API_URL}/ticket`, formData);
  }

  acknowledgeTicket(data: any) {
    return this.http.post(`${this.API_URL}/ticket/acknowledge`, data);
  }

  escalateTicket(data: any) {
    return this.http.post(`${this.API_URL}/ticket/escalate`, data);
  }

  updateStatus(data: any) {
    return this.http.post(`${this.API_URL}/ticket/update-status`, data);
  }

  countTicket(status: string): Observable<number> {
    return this.http.get<any>(`${this.API_URL}/ticket/count`, {
      params: { status },
    });
  }

  topdueTickets(direction: string) {
    return this.http.get<any>(`${this.API_URL}/ticket/get-top-upcoming-due-tickets`, {
      params: { direction },
    });
  }
}
