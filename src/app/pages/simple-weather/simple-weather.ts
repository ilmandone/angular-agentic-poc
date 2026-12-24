import { Component, inject, signal } from '@angular/core';
import { CopilotKit } from '@copilotkit/angular';
import { randomUUID } from '@ag-ui/client';
import { injectWeatherAgentStore } from '../agents/init-weather-agent-store';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-simple-weather',
  templateUrl: './simple-weather.html',
})
export class SimpleWeather {
  private readonly copilotKit = inject(CopilotKit);
  protected readonly store = injectWeatherAgentStore();
  private readonly model = signal({ text: '' });
  protected readonly chatForm = form(this.model);

  protected async send(): Promise<void> {
    const content = this.chatForm.text().value();
    const agent = this.store().agent;
    agent.addMessage({ id: randomUUID(), role: 'user', content });
    this.chatForm.text().value.set('');
    await this.copilotKit.core.runAgent({ agent });
  }
}
