import { createFrontendTool } from '../shared/tool-definition';
import { weatherSchema } from '../schema/weather.schema';
import { z } from 'zod'
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { WeatherService } from '../state/weather';

export const displayFullWeatherInfo = createFrontendTool({
  name: 'displayFullWeatherInfo',
  description: `
    Store the weather info into weather state service and navigate to the weather detail page to display all the info in a more extended way.
    Use this tool if the user ask for detailed weather information instead of coincise display.
  `,
  parameters: z.object({
    info: weatherSchema,
  }),
  handler: async({info}) => {
    const router = inject(Router)
    const weatherSrv = inject(WeatherService)

    weatherSrv.setWeather(info)
    await router.navigate(['/full-weather'])
  },
});
