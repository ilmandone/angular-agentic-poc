import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { weatherWorkflow } from './workflows/weather-workflow';
import { WEATHER_AGENT_ID, weatherAgent } from './agents/weather-agent';
import { registerApiRoute } from '@mastra/core/server';
import { weatherAgUiRoute } from './routes/weather-ag-ui-route';

export const mastra = new Mastra({
  workflows: { weatherWorkflow },
  agents: { weatherAgent },

  storage: new LibSQLStore({
    id: 'test-storage',
    url: 'file:./test-storage.db',
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  server: {
    port: 3001,
    host: 'localhost',
    cors: {
      origin: '*',
      allowHeaders: ['Content-Type', 'Authorization'],
      allowMethods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    },
    apiRoutes: [
      // Simple AG-UI implementation for weather agent
      registerApiRoute(`/ag-ui/${WEATHER_AGENT_ID}`, {
        // the
        method: 'POST',
        handler: weatherAgUiRoute,
      }),
    ],
  },
  // Scaffolded code from Mastra init
  /*storage: new MastraCompositeStore({
    id: 'composite-storage',
    default: new LibSQLStore({
      id: 'mastra-storage',
      // Uses a hosted database when deployed (mastra env db create --kind turso),
      // and a local file during development.
      url: process.env.TURSO_DATABASE_URL ?? 'file:./mastra.db',
      authToken: process.env.TURSO_AUTH_TOKEN,
    }),
    domains: {
      observability: await new DuckDBStore().getStore('observability'),
    },
  }),*/
  /*observability: new Observability({
    configs: {
      default: {
        serviceName: 'mastra',
        exporters: [
          new MastraStorageExporter(), // Persists observability events to Mastra Storage
          new MastraPlatformExporter(), // Sends observability events to Mastra Platform (if MASTRA_PLATFORM_ACCESS_TOKEN is set)
        ],
        spanOutputProcessors: [
          new SensitiveDataFilter(), // Redacts sensitive data like passwords, tokens, keys
        ],
      },
    },
  }),*/
});
