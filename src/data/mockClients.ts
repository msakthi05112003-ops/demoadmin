export interface ClientProfile {
  id: string;
  company: string;
  initials: string;
  industry: string;
  status: 'Pending' | 'Active' | 'Completed';
  manager: string;
  started: string;
  services: string[];
  color: string;
}

export const mockClients: ClientProfile[] = [
  { id: 'c1', company: 'Indigo Labs', initials: 'IL', industry: 'Fintech', status: 'Active', manager: 'Deepa Menon', started: 'Apr 18', services: ['AI Automation', 'IT Support'], color: 'bg-cyan-500' },
  { id: 'c2', company: 'Pulse Retail', initials: 'PR', industry: 'Retail', status: 'Pending', manager: 'Arjun Kapoor', started: 'May 04', services: ['Web Dev', 'AI Automation'], color: 'bg-blue-500' },
  { id: 'c3', company: 'Nova Health', initials: 'NH', industry: 'Healthcare', status: 'Completed', manager: 'Nandini Reddy', started: 'Jan 22', services: ['IT Support', 'Automation'], color: 'bg-violet-500' },
  { id: 'c4', company: 'Strive Logistics', initials: 'SL', industry: 'Logistics', status: 'Active', manager: 'Pooja Nair', started: 'Mar 30', services: ['AI Automation', 'Web Dev'], color: 'bg-sky-500' },
  { id: 'c5', company: 'Zenith Energy', initials: 'ZE', industry: 'Energy', status: 'Pending', manager: 'Mira Singh', started: 'May 12', services: ['Automation', 'IT Support'], color: 'bg-emerald-500' },
  { id: 'c6', company: 'Vector Systems', initials: 'VS', industry: 'Enterprise IT', status: 'Active', manager: 'Karan Mehta', started: 'Feb 09', services: ['Web Dev', 'Client Support'], color: 'bg-slate-500' },
];
