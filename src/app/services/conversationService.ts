import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { ConversationCreate } from '../types/requests/conversation/ConversationCreate';
import { Conversation } from '../types/responses/data/conversation/Conversation';
import { Page } from '../types/responses/system/Page';
import { Result } from '../types/responses/system/Result';

@Injectable({ providedIn: 'root' })
export class ConversationService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${config.api.baseUrl}/conversations`;

  getMyConversations() {
    return this.http.get<Result<Page<Conversation>>>(this.baseUrl);
  }

  /** Opens the conversation of a reservation, or returns it if it already exists. */
  create(item: ConversationCreate) {
    return this.http.post<Result<Conversation>>(this.baseUrl, item);
  }

  findById(id: string) {
    return this.http.get<Result<Conversation>>(`${this.baseUrl}/${id}`);
  }
}
