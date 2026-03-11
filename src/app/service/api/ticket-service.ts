import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { getRequestParams } from '../util/request-params.util';
import { from, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getTicket(page: number = 0, size: number = 1, status:string) {
    return this.http.get<any>(`${this.API_URL}/ticket`, {
      params: { page, size, status },
    });
  }

  getTicketById(id:number){
    return this.http.get<any>(`${this.API_URL}/ticket/${id}`);
  }

  createTicket(data: any){
    return from(getRequestParams()).pipe(
      switchMap((params)=>this.http.post<any>(`${this.API_URL}/ticket`, data, { params }))
    )
  }
}
