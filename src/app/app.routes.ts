import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent) },
  { path: 'signup', loadComponent: () => import('./pages/signup/signup.component').then((m) => m.SignupComponent) },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'tickets', loadComponent: () => import('./pages/tickets/tickets.component').then((m) => m.TicketsComponent) },
      { path: 'tickets/create', loadComponent: () => import('./pages/ticket-create/ticket-create.component').then((m) => m.TicketCreateComponent) },
      { path: 'tickets/:id', loadComponent: () => import('./pages/ticket-detail/ticket-detail.component').then((m) => m.TicketDetailComponent) },
      { path: 'assignments', loadComponent: () => import('./pages/assignments/assignments.component').then((m) => m.AssignmentsComponent) },
      { path: 'categories', loadComponent: () => import('./pages/categories/categories.component').then((m) => m.CategoriesComponent) },
      { path: 'users', loadComponent: () => import('./pages/users/users.component').then((m) => m.UsersComponent) },
      { path: 'api-docs', loadComponent: () => import('./pages/api-docs/api-docs.component').then((m) => m.ApiDocsComponent) },
      { path: 'api-docs/:id', loadComponent: () => import('./pages/api-endpoint-detail/api-endpoint-detail.component').then((m) => m.ApiEndpointDetailComponent) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.component').then((m) => m.ProfileComponent) }
    ]
  },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent) }
];
