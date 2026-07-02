import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.scss'
})
export class DepartmentsComponent {
  private empService = inject(EmployeeService);
  departments = computed(() => this.empService.getDepartments()());
  employees = computed(() => this.empService.getEmployees()());

  getDeptEmployees(deptName: string) {
    return this.employees().filter(e => e.department === deptName);
  }

  formatBudget(n: number) {
    return '₹' + (n / 10000000).toFixed(1) + 'Cr';
  }

  getInitials(first: string, last: string) { return (first[0] + last[0]).toUpperCase(); }
}
