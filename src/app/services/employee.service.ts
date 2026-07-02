import { Injectable, signal } from '@angular/core';
import { Employee, Department } from '../models/employee';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees = signal<Employee[]>([
    { id: 1, firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@company.com', phone: '+91 98765 43210', department: 'Engineering', role: 'Senior Developer', salary: 1800000, joinDate: '2021-03-15', status: 'active', location: 'Bangalore', manager: 'Rohan Mehta' },
    { id: 2, firstName: 'Arjun', lastName: 'Patel', email: 'arjun.patel@company.com', phone: '+91 87654 32109', department: 'Design', role: 'UI/UX Lead', salary: 1500000, joinDate: '2020-07-01', status: 'active', location: 'Mumbai', manager: 'Neha Singh' },
    { id: 3, firstName: 'Kavita', lastName: 'Nair', email: 'kavita.nair@company.com', phone: '+91 76543 21098', department: 'HR', role: 'HR Manager', salary: 1200000, joinDate: '2019-01-20', status: 'active', location: 'Chennai', manager: 'Suresh Kumar' },
    { id: 4, firstName: 'Rohit', lastName: 'Gupta', email: 'rohit.gupta@company.com', phone: '+91 65432 10987', department: 'Finance', role: 'Finance Analyst', salary: 1100000, joinDate: '2022-06-10', status: 'on-leave', location: 'Delhi', manager: 'Anjali Reddy' },
    { id: 5, firstName: 'Sneha', lastName: 'Iyer', email: 'sneha.iyer@company.com', phone: '+91 54321 09876', department: 'Engineering', role: 'Backend Developer', salary: 1400000, joinDate: '2021-11-05', status: 'active', location: 'Hyderabad', manager: 'Rohan Mehta' },
    { id: 6, firstName: 'Vikram', lastName: 'Singh', email: 'vikram.singh@company.com', phone: '+91 43210 98765', department: 'Marketing', role: 'Marketing Head', salary: 1600000, joinDate: '2018-09-15', status: 'active', location: 'Pune', manager: 'CEO' },
    { id: 7, firstName: 'Ananya', lastName: 'Das', email: 'ananya.das@company.com', phone: '+91 32109 87654', department: 'Engineering', role: 'Frontend Developer', salary: 1200000, joinDate: '2023-02-01', status: 'active', location: 'Bangalore', manager: 'Rohan Mehta' },
    { id: 8, firstName: 'Rahul', lastName: 'Verma', email: 'rahul.verma@company.com', phone: '+91 21098 76543', department: 'Sales', role: 'Sales Manager', salary: 1350000, joinDate: '2020-04-20', status: 'inactive', location: 'Jaipur', manager: 'Vikram Singh' },
    { id: 9, firstName: 'Meera', lastName: 'Joshi', email: 'meera.joshi@company.com', phone: '+91 10987 65432', department: 'Design', role: 'Graphic Designer', salary: 900000, joinDate: '2022-08-12', status: 'active', location: 'Ahmedabad', manager: 'Arjun Patel' },
    { id: 10, firstName: 'Suresh', lastName: 'Kumar', email: 'suresh.kumar@company.com', phone: '+91 09876 54321', department: 'HR', role: 'Recruiter', salary: 850000, joinDate: '2023-05-01', status: 'active', location: 'Chennai', manager: 'Kavita Nair' },
  ]);

  private departments = signal<Department[]>([
    { id: 1, name: 'Engineering', headCount: 45, manager: 'Rohan Mehta', budget: 50000000, color: '#6366f1' },
    { id: 2, name: 'Design', headCount: 12, manager: 'Arjun Patel', budget: 15000000, color: '#ec4899' },
    { id: 3, name: 'HR', headCount: 8, manager: 'Kavita Nair', budget: 10000000, color: '#10b981' },
    { id: 4, name: 'Finance', headCount: 10, manager: 'Anjali Reddy', budget: 12000000, color: '#f59e0b' },
    { id: 5, name: 'Marketing', headCount: 15, manager: 'Vikram Singh', budget: 20000000, color: '#3b82f6' },
    { id: 6, name: 'Sales', headCount: 20, manager: 'Rahul Verma', budget: 25000000, color: '#8b5cf6' },
  ]);

  getEmployees() { return this.employees; }
  getDepartments() { return this.departments; }

  getEmployee(id: number): Employee | undefined {
    return this.employees().find(e => e.id === id);
  }

  addEmployee(emp: Omit<Employee, 'id'>): void {
    const newId = Math.max(...this.employees().map(e => e.id)) + 1;
    this.employees.update(list => [...list, { ...emp, id: newId }]);
  }

  updateEmployee(updated: Employee): void {
    this.employees.update(list => list.map(e => e.id === updated.id ? updated : e));
  }

  deleteEmployee(id: number): void {
    this.employees.update(list => list.filter(e => e.id !== id));
  }

  getStats() {
    const emps = this.employees();
    return {
      total: emps.length,
      active: emps.filter(e => e.status === 'active').length,
      onLeave: emps.filter(e => e.status === 'on-leave').length,
      inactive: emps.filter(e => e.status === 'inactive').length,
      avgSalary: Math.round(emps.reduce((sum, e) => sum + e.salary, 0) / emps.length),
    };
  }
}
