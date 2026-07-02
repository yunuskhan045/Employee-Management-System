export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  status: 'active' | 'inactive' | 'on-leave';
  avatar?: string;
  manager?: string;
  location: string;
}

export interface Department {
  id: number;
  name: string;
  headCount: number;
  manager: string;
  budget: number;
  color: string;
}
