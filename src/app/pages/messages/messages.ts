import { DatePipe } from '@angular/common';
import { Component, computed, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConversationHandler } from '../../handler/conversation/conversationHandler';
import { MessageService } from '../../services/messageService';
import { UserStore } from '../../store/user-store';
import { Conversation } from '../../types/responses/data/conversation/Conversation';
import { Message } from '../../types/responses/data/message/Message';
import { UserEssentials } from '../../types/responses/data/user/UserEssentials';

const POLL_INTERVAL_MS = 5000;

@Component({
  selector: 'app-messages',
  imports: [FormsModule, RouterLink, RouterLinkActive, DatePipe],
  template: `
    <h1>Messages</h1>
    <div class="chat">
      <aside class="card conversation-list">
        @if (conversations().length === 0) {
          <p class="muted">Conversations start from a reservation.</p>
        }
        @for (conversation of conversations(); track conversation.id) {
          <a [routerLink]="['/messages', conversation.id]" routerLinkActive="active">
            {{ nameOf(otherParticipant(conversation)) }}
            <small class="muted">{{ conversation.lastMessageAt ?? conversation.createdAt | date: 'short' }}</small>
          </a>
        }
      </aside>

      <section class="card thread">
        @if (id()) {
          <div class="messages">
            @for (message of messages(); track message.id) {
              <div class="message" [class.mine]="message.senderId === userStore.userId()">
                <p>{{ message.content }}</p>
                <small>{{ message.createdAt | date: 'short' }}</small>
              </div>
            }
          </div>
          <form class="composer" (ngSubmit)="send()">
            <input name="content" [(ngModel)]="content" maxlength="2000" placeholder="Write a message" autocomplete="off" />
            <button class="btn btn-primary" type="submit" [disabled]="!content.trim()">Send</button>
          </form>
        } @else {
          <p class="muted">Pick a conversation.</p>
        }
      </section>
    </div>
  `,
})
export class MessagesPage {
  /** Conversation id from the route, when one is open. */
  readonly id = input<string>();

  private readonly conversationHandler = inject(ConversationHandler);
  private readonly messageService = inject(MessageService);
  protected readonly userStore = inject(UserStore);

  protected readonly conversations = signal<Conversation[]>([]);
  private readonly newestFirst = signal<Message[]>([]);
  protected readonly messages = computed(() => [...this.newestFirst()].reverse());
  protected content = '';

  constructor() {
    this.conversationHandler.handleGetMyConversations().subscribe((list) => this.conversations.set(list));

    effect(() => {
      const id = this.id();
      this.newestFirst.set([]);
      if (id) {
        this.loadMessages(id);
      }
    });

    const timer = setInterval(() => {
      const id = this.id();
      if (id) {
        this.loadMessages(id);
      }
    }, POLL_INTERVAL_MS);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  otherParticipant(conversation: Conversation): UserEssentials {
    return conversation.camper.id === this.userStore.userId() ? conversation.host : conversation.camper;
  }

  nameOf(user: UserEssentials) {
    return [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Campings Maroc member';
  }

  send() {
    const id = this.id();
    const content = this.content.trim();
    if (!id || !content) {
      return;
    }
    this.messageService.send(id, { content }).subscribe((response) => {
      this.content = '';
      this.newestFirst.update((messages) => [response.data, ...messages]);
    });
  }

  private loadMessages(conversationId: string) {
    this.messageService.findByConversation(conversationId).subscribe((response) => {
      if (this.id() === conversationId) {
        this.newestFirst.set(response.data.content);
      }
    });
  }
}
