import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'simple-weather',
    loadComponent: () =>
      import('./pages/simple-weather/simple-weather').then((r) => r.SimpleWeather),
    data: {
      label: 'Simple weather',
    },
  },
  {
    path: 'full-weather',
    loadComponent: () =>
      import('./pages/full-weather/full-weather').then((r) => r.FullWeather),
    data: {
      label: 'Full weather',
    },
  },
  {
    path: '',
    redirectTo: '/simple-weather',
    pathMatch: 'full',
  },
];
