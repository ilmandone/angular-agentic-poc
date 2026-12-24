import { ContextWithMastra } from '@mastra/core/server';
import { EventType, RunAgentInput, RunErrorEvent } from '@ag-ui/client';
import { MastraAgent as AgUiMastraAgent } from '@ag-ui/mastra';
import { WEATHER_AGENT_ID } from '../agents/weather-agent';
import { streamSSE } from 'hono/streaming';


export async  function weatherAgUiRoute(c: ContextWithMastra) {
  const mastra = c.get('mastra')
  const requestContext = c.get('requestContext');

  const body = await c.req.json() as RunAgentInput

  // New mastra agent wrapped by AG-UI
  const agUIMastraAgent = new AgUiMastraAgent({
    agentId: WEATHER_AGENT_ID,
    agent: mastra.getAgent(WEATHER_AGENT_ID),
    resourceId: body.threadId,
    requestContext,
    threadId: body.threadId,
    initialMessages: body.messages
  });

  // Build the SSE stream with Hono.
  return streamSSE(
    c as unknown as Parameters<typeof streamSSE>[0],
    async (sse) => {
      let errorDispatched = false
      try {
        // Run the ag-ui mastra agent
        await agUIMastraAgent.runAgent(body, {
          // Catch the events from the agent
          onEvent: async({event}) => {
            // If the event is an error set the flag to prevent duplicate error emission
            if(event.type === EventType.RUN_ERROR) {
              errorDispatched = true
            }
            // Stringify the event payload and send write it into the stream
            await sse.writeSSE({data: JSON.stringify(event)})
          }
        })
      } catch (error) {
        if(errorDispatched)
          return

        const runError: RunErrorEvent = {
          type: EventType.RUN_ERROR,
          message: error instanceof Error ? error.message : String(error)
        }

        await sse.writeSSE({ data: JSON.stringify(runError) });
      }
    }
  )
}
