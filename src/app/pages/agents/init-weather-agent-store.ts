import { CopilotKit, injectAgentStore, registerComponent } from '@copilotkit/angular';
import { inject } from '@angular/core';
import { HttpAgent, randomUUID } from '@ag-ui/client';
import { attachSentFilter, developerMessagesAsUser } from '../../shared/agent-middleware';
import { createComponentTool } from '../../shared/tool-definition';

const AGENT_ID = 'weatherAgent'
const AGENT_URL = 'http://localhost:3001/ag-ui/weatherAgent'

export function injectWeatherAgentStore() {
  const copilotKit = inject(CopilotKit)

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
  /*registerComponent({
    component: createComponentTool({

    }),
    agentId: AGENT_ID
  })*/

  copilotKit.updateRuntime({
    selfManagedAgents: {
      ...copilotKit.agents(),
      [AGENT_ID]: httpAgent
    }
  })

  // Return a signal that will be updated with messages and states
  return injectAgentStore(AGENT_ID)
}
