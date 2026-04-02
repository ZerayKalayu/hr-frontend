import { Component } from '@angular/core';
import { DepartmentService } from './department.service';
import { Department } from './department.model';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-department',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-department.component.html'
})
export class AddDepartmentComponent {
  departmentForm: FormGroup;
  message = '';

  constructor(
    private fb: FormBuilder,
    private departmentService: DepartmentService
  ) {
    this.departmentForm = this.fb.group({
      departmentCode: ['', Validators.required],
      departmentName: ['', Validators.required],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.departmentForm.invalid) return;

    const department: Department = this.departmentForm.value;

    this.departmentService.addDepartment(department).subscribe({
      next: (res) => {
        this.message = `Department "${res.departmentName}" added successfully!`;
        this.departmentForm.reset();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Failed to add department. Check your JWT or server.';
      }
    });
  }
}