export interface TaskCard {
  id: string;
  title: string;
  assignee: string;
  assigneeInitials: string;
  status: 'Backlog' | 'In Progress' | 'In Review' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
  due: string;
  project: string;
  progress?: number;
}

export const mockTasks: TaskCard[] = [
  { id: 't1', title: 'Deploy bot pipeline for Neptune', assignee: 'Nandini Reddy', assigneeInitials: 'NR', status: 'In Progress', priority: 'High', due: 'Jun 14', project: 'Neptune Launch', progress: 62 },
  { id: 't2', title: 'Design dashboard flows for Aura', assignee: 'Karan Mehta', assigneeInitials: 'KM', status: 'Backlog', priority: 'Medium', due: 'Jun 20', project: 'Aura CRM' },
  { id: 't3', title: 'Review security audit report', assignee: 'Rohit Sharma', assigneeInitials: 'RS', status: 'In Review', priority: 'High', due: 'Jun 12', project: 'Data Shield' },
  { id: 't4', title: 'Client kickoff for Indigo Labs', assignee: 'Deepa Menon', assigneeInitials: 'DM', status: 'Done', priority: 'Low', due: 'Jun 08', project: 'Indigo Labs' },
  { id: 't5', title: 'Train QA regression suite', assignee: 'Vikram Joshi', assigneeInitials: 'VJ', status: 'In Progress', priority: 'Medium', due: 'Jun 15', project: 'Neptune Launch', progress: 48 },
  { id: 't6', title: 'Create onboarding assets', assignee: 'Mira Singh', assigneeInitials: 'MS', status: 'Backlog', priority: 'Low', due: 'Jun 25', project: 'Automaitee Suite' },
  { id: 't7', title: 'Set up real-time alert workflow', assignee: 'Arjun Kapoor', assigneeInitials: 'AK', status: 'In Review', priority: 'High', due: 'Jun 11', project: 'Pulse Alerts', progress: 82 },
];
