import { Component, signal } from '@angular/core';
import { Chat } from '@ai-sdk/angular';
import { DefaultChatTransport } from 'ai';
import { JsonPipe } from '@angular/common';

const RESOURCE_ID = 'example-user';

function getThreadId(): string {
  const key = `mastra-thread-id:${RESOURCE_ID}`;
  let threadId = localStorage.getItem(key);
  if (!threadId) {
    threadId = crypto.randomUUID();
    localStorage.setItem(key, threadId);
  }
  return threadId;
}


@Component({
  imports: [JsonPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly chat = new Chat({
    transport: new DefaultChatTransport({
      api: 'http://localhost:4111/chat/weather-agent',
      prepareSendMessagesRequest: ({ messages }) => ({
        body: {
          messages: [messages[messages.length - 1]],
          memory: {
            thread: getThreadId(),
            resource: RESOURCE_ID,
          },
        },
      }),
    }),
  });

  readonly input = signal('');

  sendMessage(event: Event) {
    event.preventDefault();

    const text = this.input().trim();
    if (!text || this.chat.status === 'submitted' || this.chat.status === 'streaming') {
      return;
    }

    this.chat.sendMessage({ text });
    this.input.set('');
  }
}
