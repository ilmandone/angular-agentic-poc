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
    path: '',
    redirectTo: '/simple-weather',
    pathMatch:'full'
  }
];
