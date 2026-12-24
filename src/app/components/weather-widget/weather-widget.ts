import { Component, input } from '@angular/core';
import { z } from 'zod';
import { createComponentTool } from '../../shared/tool-definition';
import { AngularToolCall, ToolRenderer } from '@copilotkit/angular';

/**
 * tool - {"temperature":8,"feelsLike":5.4,"humidity":65,"windSpeed":5,"windGust":16.6,"conditions":"Overcast","location":"Bologna"}
 *
 * A Bologna il cielo è coperto e ci sono **8 °C**, con una temperatura percepita di **5,4 °C**. L’umidità è al **65%** e il vento soffia a **5 km/h**, con raffiche fino a **16,6 km/h**. Non sono disponibili dati sulle precipitazioni.
 */

const weatherWidgetSchema = z.object({
  temperature: z.number(),
  feelsLike: z.number().describe('perceived temperature'),
  humidity: z.number(),
  condition: z.string().describe('sky condition'),
  location: z.string().describe('weather forecast location name'),
  windSpeed: z.number(),
  windGust: z.number(),
});

type WeatherWidgetArgs = z.infer<typeof weatherWidgetSchema>;

@Component({
  imports: [],
  selector: 'app-weather-widget',
  templateUrl: './weather-widget.html',
})
export class WeatherWidget implements ToolRenderer<WeatherWidgetArgs> {
  readonly toolCall = input.required<AngularToolCall<WeatherWidgetArgs>>();
}

export const weatherWidget = createComponentTool({
  name: 'weatherWidget',
  description: `
    Renders the forecast weather values in a fashionable way.
    Call this after a user requirest, all the time that you need to display weather information
    related to a location.
  `,
  parameters: weatherWidgetSchema,
  component: WeatherWidget,
  followUp: false,
});
