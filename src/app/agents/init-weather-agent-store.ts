import { CopilotKit, injectAgentStore, registerComponent, registerFrontendTool } from '@copilotkit/angular';
import { inject } from '@angular/core';
import { HttpAgent, randomUUID } from '@ag-ui/client';
import { attachSentFilter, developerMessagesAsUser } from '../shared/agent-middleware';
import { weatherWidget } from '../components/weather-widget/weather-widget';
import { displayFullWeatherInfo } from '../tools/weather-state';


const AGENT_ID = 'weatherAgent';
const AGENT_URL = 'http://localhost:3001/ag-ui/weatherAgent';

export function injectWeatherAgentStore() {
  const copilotKit = inject(CopilotKit);

  const httpAgent = new HttpAgent({
    agentId: AGENT_ID,
    url: AGENT_URL,
    threadId: randomUUID(),
  });

  // Convert developer messages in user messages.
  httpAgent.use(developerMessagesAsUser);

  // Prevent copilotkit to send the whole catalog in each request.
  attachSentFilter(httpAgent);

  // Register component
  registerComponent({
    ...weatherWidget,
    agentId: AGENT_ID,
  });

  registerFrontendTool({
    ...displayFullWeatherInfo,
    agentId: AGENT_ID,
  });



  copilotKit.updateRuntime({
    selfManagedAgents: {
      ...copilotKit.agents(),
      [AGENT_ID]: httpAgent,
    },
  });

  // Return a signal that will be updated with messages and states
  return injectAgentStore(AGENT_ID);
}
