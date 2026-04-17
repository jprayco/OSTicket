import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment as env } from '../../../environments/environment';
import { ChatRequest, ChatResponse } from '../../model/api/Chat.model';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private readonly apiUrl = env.apiUrl + '/api/chat/message';
  sessionId: string;

  constructor(private http: HttpClient) {
    this.sessionId = this.getOrCreateSession();
  }

  private getOrCreateSession(): string {
    const stored = sessionStorage.getItem('chat_session_id');
    if (stored) return stored;
    const newId = `${Date.now()}-${crypto.randomUUID()}`;
    sessionStorage.setItem('chat_session_id', newId);
    return newId;
  }

  sendMessage(message: string): Observable<ChatResponse> {
    const payload: ChatRequest = {
      message,
      sessionId: this.sessionId,
    };
    return this.http.post<ChatResponse>(this.apiUrl, payload).pipe(catchError(this.handleError));
  }

  clearSession(): void {
    sessionStorage.removeItem('chat_session_id');
    this.sessionId = this.getOrCreateSession();
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Something went wrong. Please try again.';
    if (error.status === 0) {
      message = 'Cannot reach the server. Check your connection.';
    } else if (error.status === 503) {
      message = 'The AI service is unavailable. Please try again shortly.';
    }
    return throwError(() => new Error(message));
  }
}
