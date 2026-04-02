import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from '../employee.service'; // <- import your service
import { AsyncPipe, NgForOf } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core'; // add


@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, NgForOf, AsyncPipe], // import CommonModule + structural directives
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css'],
})
export class EmployeeList implements OnInit {
  employees: Employee[] = [];
  message = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe({
      next: (res) => {
        this.employees = res.employees;
       // ✅ FIX: delay update to next change detection cycle
      // ✅ ONLY change this line
      setTimeout(() => {
        this.message = res.message;
      });

      },
      error: (err) => console.error('Failed to load employees', err),
    });
  }
}