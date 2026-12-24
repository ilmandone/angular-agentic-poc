/**
 * Simple client demo tests for an ag-ui route
 */
import { HttpAgent, randomUUID } from '@ag-ui/client';
import process from 'node:process';

const agent = new HttpAgent({
  url: 'http://localhost:3001/ag-ui/weatherAgent',
  threadId: randomUUID()
})

agent.addMessage({
  id: randomUUID(),
  role: 'user',
  content: 'Ciao, chi sei ?'
})

async function main(): Promise<void> {
  await agent.runAgent(
    { runId: randomUUID() },
    {
      onTextMessageContentEvent: ({ event }) => {
        process.stdout.write(event.delta);
      },
      onRunFinishedEvent: () => {
        console.log('DONE !!!!');
      },
    },
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
