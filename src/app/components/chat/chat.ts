import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-chat',
  imports: [TranslatePipe],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {
  message = '';
  readonly messages: ChatMessage[] = [];

  sendMessage(message: string): void {
    const text = message.trim();

    if (text) {
      this.messages.push({ text, sender: 'user' });
      this.messages.push({ text: 'chat.response', sender: 'assistant', translated: true });
      this.message = '';
    }
  }
}

type ChatMessage = {
  text: string;
  sender: 'user' | 'assistant';
  translated?: boolean;
};
