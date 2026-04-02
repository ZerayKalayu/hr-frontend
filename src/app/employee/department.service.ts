import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Department } from './department.model';
import { Observable } from 'rxjs';
import { AuthService } from '../auth/auth.service';

@Injectable({ providedIn: 'root' })
export class DepartmentService {

  private baseUrl = 'http://localhost:8082/employee-information';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  addDepartment(dept: Department): Observable<Department> {
    const token = this.authService.getToken();

    const headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${token}`
    );

    return this.http.post<Department>(
      `${this.baseUrl}/add-department`,
      dept,
      { headers }
    );
  }
}