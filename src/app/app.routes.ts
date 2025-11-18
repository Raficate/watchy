import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'movies-to-watch',
    loadComponent: () => import('./pages/movies-to-watch/movies-to-watch.page').then( m => m.MoviesToWatchPage)
  },
  {
    path: 'series-to-watch',
    loadComponent: () => import('./pages/series-to-watch/series-to-watch.page').then( m => m.SeriesToWatchPage)
  },
  {
    path: 'config',
    loadComponent: () => import('./pages/config/config.page').then( m => m.ConfigPage)
  },
];
