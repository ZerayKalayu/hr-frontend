import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AuthService } from './auth.service'; // ✅ correct path

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule // ✅ required for HttpClient injection
  ],
  template: `
    <h2>Login</h2>

    <input [(ngModel)]="username" placeholder="Username">
    <input [(ngModel)]="password" type="password" placeholder="Password">

    <button (click)="login()">Login</button>

    <p>{{ message }}</p>
  `
})
export class LoginComponent {

  username = '';
  password = '';
  message = '';

  constructor(
    private authService: AuthService, // ✅ clean, no HttpClient needed here
    private router: Router // ✅ ADD THIS
  ) {}

  login(): void {
  this.authService.login(this.username, this.password).subscribe({
    next: () => {
      this.message = 'Login success';

      //this.router.navigate(['/employees']); // ✅ REDIRECT HERE
       this.router.navigate(['/home']);
    },
    error: () => this.message = 'Login failed'
  });
}
}