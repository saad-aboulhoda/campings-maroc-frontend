import { inject, Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { ConversationService } from '../../services/conversationService';

@Injectable({ providedIn: 'root' })
export class ConversationHandler {
  private readonly conversationService = inject(ConversationService);

  handleGetMyConversations() {
    return this.conversationService.getMyConversations().pipe(
      map((response) => response.data.content),
      catchError((error) => {
        console.error('Error fetching conversations:', error);
        return of([]);
      }),
    );
  }
}
