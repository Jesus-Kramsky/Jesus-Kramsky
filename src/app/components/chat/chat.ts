import { Component, inject, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-chat',
  imports: [TranslatePipe],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {
  message = '';
  readonly isSending = signal(false);
  readonly messages: ChatMessage[] = [];
  private readonly http = inject(HttpClient);
  translate = inject(TranslateService);

  sendMessage(message: string) {
    const text = message.trim();
    if (!text || this.isSending()) {
      return;
    }

    this.messages.push({ text, sender: 'user' });
    this.message = '';
    this.isSending.set(true);
    this.http
      .post<ChatResponse>('https://jesus-kramsky-my-personal-chat.vercel.app/api/chat', {
        message: text,
        lang: this.translate.currentLang(),
      })
      .pipe(finalize(() => this.isSending.set(false)))
      .subscribe({
        next: (res) => {
          const reply = res.response || res.reply || res.message || res.text || '';
          this.messages.push({ text: reply, sender: 'assistant' });
        },
        error: (err) => {
          console.error('Error sending message:', err);
          this.messages.push({
            text: 'Error sending message. Please try again.',
            sender: 'assistant',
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
