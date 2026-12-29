import { CanActivateFn, Router } from '@angular/router';
import { inject, Signal, computed } from '@angular/core';
import { WeatherService } from '../state/weather';

export const hasWeatherState = (): Signal<boolean> => {
  const weatherSrv = inject(WeatherService);
  return computed(() => weatherSrv.weather() !== null);
};

export const haveWeatherStateGuard: CanActivateFn = () =>
  hasWeatherState()() || inject(Router).createUrlTree(['/simple-weather']);
