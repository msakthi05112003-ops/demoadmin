export interface ProjectSummary {
  id: string;
  name: string;
  client: string;
  progress: number;
  status: 'Active' | 'On Hold' | 'Completed';
  start: string;
  deadline: string;
  budget: string;
  team: string[];
  milestones: { stage: string; completed: boolean }[];
  tasks: string[];
}

export const mockProjects: ProjectSummary[] = [
  {
    id: 'p1',
    name: 'Neptune Launch',
    client: 'Indigo Labs',
    progress: 72,
    status: 'Active',
    start: 'Mar 05',
    deadline: 'Jul 02',
    budget: '₹5.8L/₹8.5L',
    team: ['NR', 'RS', 'VJ'],
    milestones: [
      { stage: 'Requirements', completed: true },
      { stage: 'Prototype', completed: true },
      { stage: 'Deployment', completed: false },
      { stage: 'Support', completed: false },
    ],
    tasks: ['Deploy bot pipeline', 'Review security audit', 'Train regression suite'],
  },
  {
    id: 'p2',
    name: 'Aura CRM',
    client: 'Pulse Retail',
    progress: 48,
    status: 'On Hold',
    start: 'Apr 10',
    deadline: 'Aug 16',
    budget: '₹3.2L/₹6.0L',
    team: ['KM', 'DM', 'MS'],
    milestones: [
      { stage: 'Discovery', completed: true },
      { stage: 'Design', completed: false },
      { stage: 'Integration', completed: false },
      { stage: 'Launch', completed: false },
    ],
    tasks: ['Design dashboard flows', 'Client kickoff', 'UX refinements'],
  },
  {
    id: 'p3',
    name: 'Data Shield',
    client: 'Nova Health',
    progress: 92,
    status: 'Completed',
    start: 'Jan 08',
    deadline: 'May 29',
    budget: '₹6.1L/₹6.1L',
    team: ['AK', 'PN', 'RS'],
    milestones: [
      { stage: 'Audit', completed: true },
      { stage: 'Remediation', completed: true },
      { stage: 'Validation', completed: true },
      { stage: 'Delivery', completed: true },
    ],
    tasks: ['Review audit report', 'Set up alerts', 'Final handoff'],
  },
];
