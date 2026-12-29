import { Service, signal } from '@angular/core';
import { WeatherArgs } from '../schema/weather.schema';

@Service()
export class WeatherService {
  private _weather = signal<WeatherArgs | null>({
    location: 'Bologna',
    condition: 'Foggy',
    temperature: 2.5,
    feelsLike: 0.6,
    windSpeed: 10,
    windGust: 50,
    humidity: 10
  });

  get weather() {
    return this._weather.asReadonly()
  }

  setWeather(w: WeatherArgs) {
    this._weather.set(w)
  }
}
