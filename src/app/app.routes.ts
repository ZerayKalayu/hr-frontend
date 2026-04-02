import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [

  // default → login
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login'
  },

  // public route
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login.component').then(m => m.LoginComponent)
  },

  // protected routes
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent),
    canActivate: [AuthGuard]
  },

  {
    path: 'employees',
    loadComponent: () =>
      import('./employee/employee-list/employee-list')
        .then(m => m.EmployeeList),
    canActivate: [AuthGuard]
  },

  {
    path: 'add-department',
    loadComponent: () =>
      import('./employee/add-department.component')
        .then(m => m.AddDepartmentComponent),
    canActivate: [AuthGuard]
  },

  // fallback
  {
    path: '**',
    redirectTo: 'login'
  }
];