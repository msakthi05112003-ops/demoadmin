export type EmployeeStatus = 'Online' | 'Away' | 'Offline';

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  attendance: number;
  tasks: number;
  skills: string[];
  initials: string;
}

export const mockEmployees: Employee[] = [
  { id: 'e1', name: 'Arjun Kapoor', role: 'Product Manager', department: 'Management', status: 'Online', attendance: 96, tasks: 12, skills: ['Automation', 'Strategy'], initials: 'AK' },
  { id: 'e2', name: 'Nandini Reddy', role: 'Lead Engineer', department: 'Engineering', status: 'Online', attendance: 98, tasks: 18, skills: ['AI', 'Python'], initials: 'NR' },
  { id: 'e3', name: 'Karan Mehta', role: 'UI/UX Designer', department: 'Design', status: 'Away', attendance: 92, tasks: 7, skills: ['Figma', 'Prototyping'], initials: 'KM' },
  { id: 'e4', name: 'Mira Singh', role: 'Sales Executive', department: 'Sales', status: 'Offline', attendance: 89, tasks: 5, skills: ['Client Success', 'CRM'], initials: 'MS' },
  { id: 'e5', name: 'Rohit Sharma', role: 'DevOps Engineer', department: 'Engineering', status: 'Online', attendance: 94, tasks: 10, skills: ['AWS', 'CI/CD'], initials: 'RS' },
  { id: 'e6', name: 'Pooja Nair', role: 'IT Support Lead', department: 'Support', status: 'Online', attendance: 99, tasks: 9, skills: ['ITSM', 'Remote Support'], initials: 'PN' },
  { id: 'e7', name: 'Vikram Joshi', role: 'QA Analyst', department: 'Engineering', status: 'Away', attendance: 95, tasks: 11, skills: ['Automation Testing', 'Selenium'], initials: 'VJ' },
  { id: 'e8', name: 'Deepa Menon', role: 'Account Manager', department: 'Sales', status: 'Online', attendance: 97, tasks: 6, skills: ['Client Retention', 'Reporting'], initials: 'DM' },
];
