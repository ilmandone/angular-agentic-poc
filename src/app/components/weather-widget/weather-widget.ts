import { Component, computed, input, Signal } from '@angular/core';
import { createComponentTool } from '../../shared/tool-definition';
import { AngularToolCall, ToolRenderer } from '@copilotkit/angular';
import { LucideDroplets, LucideWind } from '@lucide/angular';
import { WeatherArgs, weatherSchema } from '../../schema/weather.schema';

const bgStatusToColorMap = new Map<BgStatus, string>([
  ['neutral', 'bg-neutral-100'],
  ['cold', 'bg-blue-100'],
  ['hot', 'bg-red-100'],
  ['warm', 'bg-orange-100'],
]);

type BgStatus = 'hot' | 'warm' | 'neutral' | 'cold';

@Component({
  imports: [LucideWind, LucideDroplets],
  selector: 'app-weather-widget',
  templateUrl: './weather-widget.html',
})
export class WeatherWidget implements ToolRenderer<WeatherArgs> {
  // Inputs
  readonly toolCall = input.required<AngularToolCall<WeatherArgs>>();

  protected args = computed(() => this.toolCall().args);
  protected bgColorClass: Signal<string | undefined> = computed(() => {
    const args = this.toolCall().args;
    if (!args.temperature) return 'neutral';

    const bgStatus =
      args.temperature > 30
        ? 'hot'
        : args.temperature > 12
          ? 'warm'
          : args.temperature > 0
            ? 'neutral'
            : 'cold';

    return bgStatusToColorMap.get(bgStatus);
  });
}

/**
 * Component tool
 */
export const weatherWidget = createComponentTool({
  name: 'weatherWidget',
  description: `
    Renders the forecast weather values in a fashionable way.
    Call this after a user requirest, all the time that you need to display weather information
    related to a location.
  `,
  parameters: weatherSchema,
  component: WeatherWidget,
  followUp: false,
});
