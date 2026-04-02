import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
   <h2>HR Management</h2>

<nav class="tabs">
  <a routerLink="/home/employees">Employees</a>
    &nbsp;&nbsp;&nbsp;&nbsp;
  <a routerLink="/home/departments">Departments</a>
</nav>

<hr>

    <router-outlet></router-outlet>
  `
})
export class HomeComponent {}