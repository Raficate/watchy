import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'movies-to-watch',
        loadComponent: () =>
          import('../pages/movies-to-watch/movies-to-watch.page').then((m) => m.MoviesToWatchPage),
      },
      {
        path: 'series-to-watch',
        loadComponent: () =>
          import('../pages/series-to-watch/series-to-watch.page').then((m) => m.SeriesToWatchPage),
      },
      {
        path: 'config',
        loadComponent: () =>
          import('../pages/config/config.page').then((m) => m.ConfigPage),
      },
      {
        path: '',
        redirectTo: '/tabs/movies-to-watch',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/movies-to-watch',
    pathMatch: 'full',
  },
];
