import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { CommentDTO } from '../../model/api/CommentDTO';
import { Observable } from 'rxjs';
import { PageDTO } from '../../model/api/PageDTO';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  http = inject(HttpClient);
  private API_URL = env.apiUrl;

  getCommentByTicketId(page: number = 0, size: number = 1, id: number): Observable<PageDTO<CommentDTO>> {
    return this.http.get<PageDTO<CommentDTO>>(`${this.API_URL}/comment/${id}`, {
      params: { page, size },
    });
  }

  getCommentNotes(){
      return this.http.get<any>(`${this.API_URL}/comment/comment-notes`);
  }

  createComment(formData: FormData): Observable<any>{
    return this.http.post(`${this.API_URL}/comment`, formData);
  }
}
