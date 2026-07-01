import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HolidayService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getHoliday() {
    return this.http.get<any>(`${this.API_URL}/holiday`);
  }
}
