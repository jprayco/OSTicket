import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { Client } from '../../module/client/client';
import { from, switchMap } from 'rxjs';
import { getRequestParams } from '../util/request-params.util';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getClients() {
    return this.http.get<any>(`${this.API_URL}/company`);
  }

  getClientPaginated(page: number = 0, size: number = 1) {
    return this.http.get<any>(`${this.API_URL}/company/list`, {
      params: { page, size },
    });
  }

  createClient(data: any) {
    const payload = {
      ...data,
      contractStart: new Date(data.contractStart).toISOString().split('.')[0],
      contractEnd: new Date(data.contractEnd).toISOString().split('.')[0],
    };

    return from(getRequestParams()).pipe(
      switchMap((params) => this.http.post<any>(`${this.API_URL}/company`, payload, { params })),
    );
  }
}
