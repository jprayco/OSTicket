import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getCategories() {
    return this.http.get<any>(`${this.API_URL}/category`);
  }
}
