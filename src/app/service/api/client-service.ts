import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  private params = {
    longitude: '121.05',
    latitude: '14.6167',
    ipAddress: '120.28.165.77',
    os: 'Windows',
    device: 'desktop',
    browser: 'Chrome',
  };

  getClients() {
    return this.http.get<any>(`${this.API_URL}/company`);
  }

  createClient(data: any) {
    const payload = {
      ...data,
      contractStart: new Date(data.contractStart).toISOString().split('.')[0],
      contractEnd: new Date(data.contractEnd).toISOString().split('.')[0],
    };

    return this.http.post<any>(`${this.API_URL}/company`, payload, { params: this.params });
  }
}
