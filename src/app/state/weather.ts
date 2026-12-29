import { Service, signal } from '@angular/core';
import { WeatherArgs } from '../schema/weather.schema';

@Service()
export class WeatherService {
  private _weather = signal<WeatherArgs | null>(null);

  get weather() {
    return this._weather.asReadonly()
  }

  setWeather(w: WeatherArgs) {
    this._weather.set(w)
  }
}
