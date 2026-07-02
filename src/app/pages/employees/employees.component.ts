import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss'
})
export class EmployeesComponent {
  private empService = inject(EmployeeService);

  searchQuery = signal('');
  selectedDept = signal('All');
  selectedStatus = signal('All');

  departments = ['All', 'Engineering', 'Design', 'HR', 'Finance', 'Marketing', 'Sales'];
  statuses = ['All', 'active', 'on-leave', 'inactive'];

  filteredEmployees = computed(() => {
    const q = this.searchQuery().toLowerCase();
    return this.empService.getEmployees()().filter(e => {
      const matchName = `${e.firstName} ${e.lastName}`.toLowerCase().includes(q) || e.email.toLowerCase().includes(q);
      const matchDept = this.selectedDept() === 'All' || e.department === this.selectedDept();
      const matchStatus = this.selectedStatus() === 'All' || e.status === this.selectedStatus();
      return matchName && matchDept && matchStatus;
    });
  });

  deleteEmployee(id: number, event: Event) {
    event.stopPropagation();
    if (confirm('Delete this employee?')) {
      this.empService.deleteEmployee(id);
    }
  }

  getInitials(first: string, last: string) { return (first[0] + last[0]).toUpperCase(); }

  getAvatarColor(dept: string): string {
    const colors: Record<string, string> = {
      'Engineering': '#6366f1', 'Design': '#ec4899',
      'HR': '#10b981', 'Finance': '#f59e0b',
      'Marketing': '#3b82f6', 'Sales': '#8b5cf6'
    };
    return colors[dept] || '#64748b';
  }

  formatSalary(n: number) { return '₹' + (n / 100000).toFixed(1) + 'L'; }
}
