import { Component, inject } from '@angular/core';
import { WeatherService } from '../../state/weather';
import { LucideThermometerSun, LucideWind, LucideWindArrowUp } from '@lucide/angular';

@Component({
  imports: [LucideThermometerSun, LucideWind, LucideWindArrowUp],
  selector: 'app-full-weather',
  templateUrl: './full-weather.html',
  host: {
    class: 'relative block',
  },
})
export class FullWeather {
  private _weatherSrv = inject(WeatherService);

  protected weatherInfo = this._weatherSrv.weather;
}
