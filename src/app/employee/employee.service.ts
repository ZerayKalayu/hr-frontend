import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  id: number;
  name: string;
  email: string;
}

export interface EmployeeResponse {
  employees: Employee[];
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseUrl = 'http://localhost:8082/employee-information';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<EmployeeResponse> {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ5YXJleiIsInJvbGVzIjpbIlJPTEVfSFJfQURNSU4iXSwic2NvcGUiOiJIUiIsImlhdCI6MTc3NDM3ODYwOCwiZXhwIjoxNzc0NDY1MDA4fQ.wa69u_HgKXm6Jktk4jhBgMTPSp8jibVrkjvS6uoevWI'; // Replace with actual JWT for HR_ADMIN
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);

    return this.http.get<EmployeeResponse>(`${this.baseUrl}/view-employees`, {
      headers,
      params: { departmentName: 'Marketing' }, // optional
    });
  }
}