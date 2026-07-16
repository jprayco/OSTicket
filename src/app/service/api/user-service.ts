import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { MessageResponse } from '../../model/api/MessageResponseDTO';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getAllUsersPaginated(page: number = 0, size: number = 1) {
    return this.http.get<any>(`${this.API_URL}/users/paginated`, {
      params: { page, size },
    });
  }

  getUserById(id: string) {
    return this.http.get<any>(`${this.API_URL}/users/${id}`);
  }

  getConsultants() {
    return this.http.get<any>(`${this.API_URL}/users/consultant`);
  }

  getCompanies() {
    return this.http.get<any>(`${this.API_URL}/users/company-code`);
  }

  createUser(data: any) {
    return this.http.post(`${this.API_URL}/users`, data);
  }

  updatePassword(data: any) {
    return this.http.post(`${this.API_URL}/password/admin-reset`, data);
  }

  sendResetEmailLink(data: any) {
    return this.http.post<MessageResponse>(`${this.API_URL}/password/forgot`, data);
  }
}
