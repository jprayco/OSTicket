import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getSLAperMonth() {
    return this.http.get<any>(`${this.API_URL}/sla/get-sla`);
  }

  getConsultantPendingTickets() {
    return this.http.get<any>(`${this.API_URL}/sla/get-consultant-pending-ticket`);
  }

  getConsultantTicketOverview(from: string, to: string) {
    return this.http.get<any>(`${this.API_URL}/sla/grades/all`, {
      params: new HttpParams().set('from', from ?? '').set('to', to ?? ''),
    });
  }

  getSLAGrade() {
    return this.http.get<any>(`${this.API_URL}/sla/sla-grade`);
  }

  getPerMonthDueTickets(from: string, to: string) {
    return this.http.get<any>(`${this.API_URL}/sla/per-month-due-tickets`, {
      params: new HttpParams().set('from', from ?? '').set('to', to ?? ''),
    });
  }
}
