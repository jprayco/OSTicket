import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { CommentDTO } from '../../model/api/CommentDTO';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getCommentByTicketId(id: number): Observable<CommentDTO[]>{
     return this.http.get<CommentDTO[]>(`${this.API_URL}/comment/${id}`);
  }
}
