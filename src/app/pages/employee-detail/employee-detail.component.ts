import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './employee-detail.component.html',
  styleUrl: './employee-detail.component.scss'
})
export class EmployeeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private empService = inject(EmployeeService);

  employee = signal<Employee | null>(null);
  editing = signal(false);
  editForm: Partial<Employee> = {};

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const emp = this.empService.getEmployee(id);
    if (emp) { this.employee.set(emp); this.editForm = { ...emp }; }
    else this.router.navigate(['/employees']);
  }

  saveChanges() {
    if (this.employee()) {
      this.empService.updateEmployee({ ...this.employee()!, ...this.editForm } as Employee);
      this.employee.set({ ...this.employee()!, ...this.editForm } as Employee);
      this.editing.set(false);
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

  formatSalary(n: number) { return '₹' + (n / 100000).toFixed(2) + 'L / yr'; }
  formatDate(d: string) { return new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }); }
}
