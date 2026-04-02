import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8082';

  constructor(private http: HttpClient) {}

  /**
   * Login using username (password ignored for test/mock scenario)
   * Stores JWT in localStorage for subsequent requests
   */
  login(username: string, password: string): Observable<string> {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, { username, password })
      .pipe(
        tap(res => {
          // Store token for future API requests
          localStorage.setItem('jwt', res.token);
        }),
        map(res => res.token)
      );
  }

  /**
   * Returns the stored JWT
   */
  getToken(): string | null {
    return localStorage.getItem('jwt');
  }

  /**
   * Returns HttpHeaders with Authorization bearer token
   */
  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders().set('Authorization', token ? `Bearer ${token}` : '');
  }
}