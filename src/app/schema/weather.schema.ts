import { z } from 'zod';

export const weatherSchema = z.object({
  temperature: z.number(),
  feelsLike: z.number().describe('perceived temperature'),
  humidity: z.number(),
  condition: z.string().describe('sky condition'),
  location: z.string().describe('weather forecast location name'),
  windSpeed: z.number(),
  windGust: z.number(),
});

export type WeatherArgs = z.infer<typeof weatherSchema>;
