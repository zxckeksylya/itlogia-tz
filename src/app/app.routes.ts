import { Routes } from '@angular/router';
import { Layout } from './pages/layout/layout';
import { Main } from './pages/main/main';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Main,
      },
      {
        path: 'not-found',
        component: NotFound,
      },
      {
        path: '**',
        redirectTo: '/not-found',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/not-found',
  },
];
