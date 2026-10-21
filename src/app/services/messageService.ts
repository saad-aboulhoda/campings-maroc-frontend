import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { MessageCreate } from '../types/requests/message/MessageCreate';
import { Message } from '../types/responses/data/message/Message';
import { Page, PageParams } from '../types/responses/system/Page';
import { Result } from '../types/responses/system/Result';
import { toParams } from './params';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly http = inject(HttpClient);

  findByConversation(conversationId: string, params: PageParams = { page: 0, size: 50 }) {
    return this.http.get<Result<Page<Message>>>(`${config.api.baseUrl}/conversations/${conversationId}/messages`, {
      params: toParams(params),
    });
  }

  send(conversationId: string, item: MessageCreate) {
    return this.http.post<Result<Message>>(`${config.api.baseUrl}/conversations/${conversationId}/messages`, item);
  }
}
