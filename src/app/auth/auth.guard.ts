// src/app/auth/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    //const token = localStorage.getItem('token'); // check if JWT exists
    const token = localStorage.getItem('jwt'); // ✅ FIXED
    if (token) {
      return true; // user is logged in
    } else {
      this.router.navigate(['/login']); // redirect to login
      return false;
    }
  }
}