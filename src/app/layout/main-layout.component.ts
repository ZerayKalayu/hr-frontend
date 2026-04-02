import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>HR Management System</h1>

    <nav>
      <a routerLink="/home">Home</a> |
      <a routerLink="/employees">Employees</a>
    </nav>

    <hr />

    <router-outlet></router-outlet>
  `
})
export class MainLayoutComponent {}