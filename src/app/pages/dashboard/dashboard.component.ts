import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private empService = inject(EmployeeService);

  stats = computed(() => this.empService.getStats());
  employees = computed(() => this.empService.getEmployees()().slice(0, 5));
  departments = computed(() => this.empService.getDepartments()());

  getInitials(first: string, last: string) {
    return (first[0] + last[0]).toUpperCase();
  }


  getAvatarColor(dept: string): string {
    const colors: Record<string, string> = {
      'Engineering': '#6366f1', 'Design': '#ec4899',
      'HR': '#10b981', 'Finance': '#f59e0b',
      'Marketing': '#3b82f6', 'Sales': '#8b5cf6'
    };
    return colors[dept] || '#64748b';
  }
  formatSalary(n: number) {
    return '₹' + (n / 100000).toFixed(1) + 'L';
  }
}
