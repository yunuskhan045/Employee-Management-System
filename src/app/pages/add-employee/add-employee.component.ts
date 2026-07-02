import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.scss'
})
export class AddEmployeeComponent {
  private empService = inject(EmployeeService);
  private router = inject(Router);

  form = {
    firstName: '', lastName: '', email: '', phone: '',
    department: 'Engineering', role: '', salary: 1000000,
    joinDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'inactive' | 'on-leave',
    location: '', manager: ''
  };

  submitted = false;

  submit() {
    this.submitted = true;
    if (!this.form.firstName || !this.form.lastName || !this.form.email || !this.form.role) return;
    this.empService.addEmployee(this.form);
    this.router.navigate(['/employees']);
  }
}
