import { Component, inject, signal } from '@angular/core';
import { CopilotKit } from '@copilotkit/angular';
import { randomUUID } from '@ag-ui/client';
import { injectWeatherAgentStore } from '../../shared/init-agent-store';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-simple-weather',
  templateUrl: './simple-weather.html',
})
export class SimpleWeather {
  private readonly copilotKit = inject(CopilotKit);
  protected readonly store = injectWeatherAgentStore();
  protected readonly text = signal('');

  protected async send(): Promise<void> {
    const agent = this.store().agent;
    agent.addMessage({ id: randomUUID(), role: 'user', content: this.text() });
    this.text.set('');
    await this.copilotKit.core.runAgent({ agent });
  }
}
