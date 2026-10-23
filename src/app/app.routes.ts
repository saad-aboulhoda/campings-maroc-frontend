import { Routes } from '@angular/router';
import { authGuard, hostGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.HomePage) },
  { path: 'campsites/:id', loadComponent: () => import('./pages/campsite/campsite').then((m) => m.CampsitePage) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then((m) => m.RegisterPage) },
  {
    path: 'reservations',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reservations/reservations').then((m) => m.ReservationsPage),
  },
  {
    path: 'reservations/:id/pay',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/payment/payment').then((m) => m.PaymentPage),
  },
  {
    path: 'messages',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/messages/messages').then((m) => m.MessagesPage),
  },
  {
    path: 'messages/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/messages/messages').then((m) => m.MessagesPage),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile/profile').then((m) => m.ProfilePage),
  },
  {
    path: 'host',
    canActivate: [hostGuard],
    loadComponent: () => import('./pages/host/host-dashboard').then((m) => m.HostDashboardPage),
  },
  {
    path: 'host/campsites/new',
    canActivate: [hostGuard],
    loadComponent: () => import('./pages/host/campsite-form').then((m) => m.CampsiteFormPage),
  },
  {
    path: 'host/campsites/:id',
    canActivate: [hostGuard],
    loadComponent: () => import('./pages/host/campsite-form').then((m) => m.CampsiteFormPage),
  },
  {
    path: 'server-error',
    loadComponent: () => import('./pages/errors/server-error').then((m) => m.ServerErrorPage),
  },
  { path: '**', loadComponent: () => import('./pages/errors/not-found').then((m) => m.NotFoundPage) },
];
