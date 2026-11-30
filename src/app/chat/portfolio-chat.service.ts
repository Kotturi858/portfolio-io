import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export const PORTFOLIO_CHAT_ENDPOINT = '/api/portfolio-chat';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatSource {
  title: string;
  url: string;
}

export interface PortfolioChatRequest {
  message: string;
  history: ChatTurn[];
}

export interface PortfolioChatResponse {
  answer: string;
  sources?: ChatSource[];
}

@Injectable({ providedIn: 'root' })
export class PortfolioChatService {
  private readonly http = inject(HttpClient);

  send(request: PortfolioChatRequest): Observable<PortfolioChatResponse> {
    return this.http.post<PortfolioChatResponse>(PORTFOLIO_CHAT_ENDPOINT, request);
  }
}
