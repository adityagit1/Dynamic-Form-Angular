import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./../app/components/login/login').then(m => m.Login),
    title: 'Login - Dynamic Engine'
  },
  {
    path: 'signup',
    loadComponent: () => import('./../app/components/signup/signup').then(m => m.Signup),
    title: 'Signup - Dynamic Engine'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./../app/components/dashboard/dashboard').then(m => m.Dashboard),
    title: 'Dashboard - Dynamic Engine'
  },
  {
    path: 'user-management',
    loadComponent: () => import('./../app/components/user-management/user-management').then(m => m.UserManagement),
    title: 'User Management - Dynamic Engine'
  },
  {
    path: 'account-management',
    loadComponent: () => import('./../app/components/account-management/account-management').then(m => m.AccountManagement),
    title: 'Account Management - Dynamic Engine',
    children: [
      {
        path: 'profile',
        loadComponent: () => import('./../app/components/account-management/profile').then(m => m.Profile),
      },
      {
        path: 'billing',
        loadComponent: () => import('./../app/components/account-management/billing').then(m => m.Billing),
      }
    ]
  },
  {
    path: 'settings',
    loadComponent: () => import('./../app/components/settings/settings').then(m => m.Settings),
    title: 'Settings - Dynamic Engine'
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];