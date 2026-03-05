import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class NatureofproblemService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getNatureOfProblems() {
    return this.http.get<any>(`${this.API_URL}/nature-of-problem`);
  }
}
