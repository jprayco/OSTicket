import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getSLAperMonth() {
    return this.http.get<any>(`${this.API_URL}/sla/get-sla`);
  }

  getConsultantPendingTickets(){
    return this.http.get<any>(`${this.API_URL}/sla/get-consultant-pending-ticket`);
  }
}
