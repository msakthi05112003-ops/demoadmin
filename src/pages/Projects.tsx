import { useState } from 'react';
import { Plus, ChevronRight, Calendar, Layers } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { mockProjects } from '../data/mockProjects';

interface ProjectsProps {
  onNavigate: (page: string) => void;
}

export function Projects({ onNavigate }: ProjectsProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const project = mockProjects.find((item) => item.id === selected) ?? mockProjects[0];

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-3xl border border-panel bg-card p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-display font-semibold text-body">Projects</p>
          <p className="mt-2 text-sm text-muted">Track milestones, budgets, and progress in one place.</p>
        </div>
        <button onClick={() => {
            setSelected(project.id);
            onNavigate('settings');
          }} className="inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent2 hover:shadow-sm">
          <Plus className="h-4 w-4" /> New Project
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          {mockProjects.map((item) => (
            <Card key={item.id} className="cursor-pointer transition hover:border-blue-500/40" onClick={() => setSelected(item.id)}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-body">{item.name}</p>
                  <p className="text-sm text-muted">{item.client}</p>
                </div>
                <Badge variant={item.status === 'Active' ? 'info' : item.status === 'Completed' ? 'success' : 'warning'}>{item.status}</Badge>
              </div>
              <div className="mt-4 rounded-3xl bg-panel p-3">
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>{item.progress}%</span>
                  <span>{item.budget}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-surface">
                  <div className="h-2 rounded-full bg-cyan-400" style={{ width: `${item.progress}%` }} />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-body">
                {item.team.map((member) => (
                  <span key={member} className="rounded-full bg-panel px-3 py-1 text-body">{member}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-muted">
                <span>{item.start}</span>
                <span>{item.deadline}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-body">{project.name}</p>
                <p className="text-sm text-muted">{project.client}</p>
              </div>
              <Badge variant={project.status === 'Active' ? 'info' : project.status === 'Completed' ? 'success' : 'warning'}>{project.status}</Badge>
            </div>
            <div className="grid gap-4 text-sm text-muted">
              <div className="flex items-center justify-between">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-panel">
                <div className="h-2 rounded-full bg-accent" style={{ width: `${project.progress}%` }} />
              </div>
              <div className="flex items-center justify-between">
                <span>Start</span>
                <span>{project.start}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Deadline</span>
                <span>{project.deadline}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Budget</span>
                <span>{project.budget}</span>
              </div>
            </div>
          </Card>
          <Card>
            <div className="mb-4 flex items-center gap-3 text-sm text-muted">
              <Layers className="h-5 w-5 text-cyan-400" />
              <p className="font-semibold text-body">Timeline & milestones</p>
            </div>
            <div className="space-y-3">
              {project.milestones.map((milestone) => (
                <div key={milestone.stage} className="flex items-center gap-3 rounded-3xl border border-panel bg-surface p-4">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-2xl ${milestone.completed ? 'bg-emerald-500 text-body' : 'bg-panel text-muted'}`}>
                    {milestone.completed ? '✓' : '•'}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-body">{milestone.stage}</p>
                    <p className="text-xs text-muted">{milestone.completed ? 'Completed' : 'Pending'}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <div className="mb-4 flex items-center gap-3 text-sm text-muted">
              <Calendar className="h-5 w-5 text-blue-400" />
              <p className="font-semibold text-body">Team Assigned</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.team.map((member) => (
                <span key={member} className="rounded-2xl bg-panel px-4 py-2 text-sm text-body">{member}</span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

