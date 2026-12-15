import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-chat',
  imports: [TranslatePipe],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {
  message = '';
  readonly messages: ChatMessage[] = [];
  private readonly http = inject(HttpClient);

  sendMessage(message: string) {
    const text = message.trim();
    if (!text) {
      return;
    }

    this.messages.push({ text, sender: 'user' });
    this.message = '';

    this.http
      .post<ChatResponse | string>('https://mypersonalchat.vercel.app/api/chat', {
        message: text,
      })
      .subscribe({
        next: (response) => {
          const assistantText =
            typeof response === 'string'
              ? response
              : (response.response ?? response.reply ?? response.message ?? response.text);

          if (assistantText) {
            this.messages.push({ text: assistantText, sender: 'assistant' });
          }
        },
        error: () => {
          this.messages.push({
            text: 'chat.error',
            sender: 'assistant',
            translated: true,
          });
        },
      });
  }
}

type ChatResponse = {
  response?: string;
  reply?: string;
  message?: string;
  text?: string;
};

type ChatMessage = {
  text: string;
  sender: 'user' | 'assistant';
  translated?: boolean;
};
