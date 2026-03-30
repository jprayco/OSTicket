import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TicketMailList {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getTicketMailList(id:number){
    return this.http.get<any>(`${this.API_URL}/ticket-mail-list/${id}`);
  }

  addUserToMailList(data: any){
    return this.http.post(`${this.API_URL}/ticket-mail-list`, data);
  }

}
