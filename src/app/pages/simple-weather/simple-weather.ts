import { Component, computed, inject, signal } from '@angular/core';
import { CopilotKit, RenderToolCalls } from '@copilotkit/angular';
import { randomUUID } from '@ag-ui/client';
import { injectWeatherAgentStore } from '../../agents/init-weather-agent-store';
import { form, FormField } from '@angular/forms/signals';
import { Message } from '@ag-ui/core';

interface ViewMessages {
  id: string;
  variant: 'user' | 'assistant';
  text: string;
  toolCalls: ChatToolCallView[];
}

type AssistantMessage = Extract<Message, { role: 'assistant' }>;

interface ChatToolCallView {
  id: string;
  message: AssistantMessage;
}

@Component({
  imports: [FormField, RenderToolCalls],
  selector: 'app-simple-weather',
  templateUrl: './simple-weather.html',
})
export class SimpleWeather {
  private readonly copilotKit = inject(CopilotKit);
  private readonly _store = injectWeatherAgentStore();

  // Input form
  private readonly model = signal({ text: '' });
  protected readonly chatForm = form(this.model);

  // Messages
  protected agentId = computed(() => this._store().agent.agentId);
  protected messages = computed(() => this._store().messages());
  protected viewMessages = computed(() => this._messagesToView(this.messages()));

  // State
  protected isRunning = computed(() => this._store().isRunning());

  /**
   * Send message to the agent
   * @protected
   */
  protected async send(): Promise<void> {
    const content = this.chatForm.text().value();
    const agent = this._store().agent;
    agent.addMessage({ id: randomUUID(), role: 'user', content });
    this.chatForm.text().value.set('');
    await this.copilotKit.core.runAgent({ agent });
  }

  /**
   * Translate agent messages to view messages
   * @param messages
   * @private
   */
  private _messagesToView(messages: Message[]): ViewMessages[] {
    return messages.map((m) => ({
      id: m.id,
      variant: m.role === 'user' ? 'user' : 'assistant',
      text: m.role === 'assistant' || m.role === 'user' ? ((m.content as string) ?? '') : '',
      toolCalls: this._messageToToolCallView(m),
    }));
  }

  private _messageToToolCallView(message: Message): ChatToolCallView[] {
    if (message.role !== 'assistant') {
      return [];
    }

    return (message.toolCalls ?? []).map((tc) => ({
      id: tc.id,
      message: { ...message, toolCalls: [tc] },
    }));
  }
}
