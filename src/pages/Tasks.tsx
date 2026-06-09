import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { mockTasks, type TaskCard } from '../data/mockTasks';
import { useLocalStorage } from '../hooks/useLocalStorage';

const columns = [
  { key: 'Backlog', label: 'Backlog' },
  { key: 'In Progress', label: 'In Progress' },
  { key: 'In Review', label: 'In Review' },
  { key: 'Done', label: 'Done' },
] as const;

export function Tasks() {
  const [tasks, setTasks] = useLocalStorage<TaskCard[]>('automaitee-tasks', mockTasks);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', assignee: 'Nandini Reddy', priority: 'Medium', due: '2026-06-20', project: 'Aura CRM' });

  useEffect(() => {
    if (tasks.length === 0) {
      setTasks(mockTasks);
    }
  }, [tasks, setTasks]);

  const grouped = useMemo(() => {
    return columns.reduce((acc, column) => {
      acc[column.key] = tasks.filter((task) => task.status === column.key);
      return acc;
    }, {} as Record<string, TaskCard[]>);
  }, [tasks]);

  const handleCreate = () => {
    setTasks((current) => [
      { id: `t-${Date.now()}`, title: form.title || 'New task', assignee: form.assignee, assigneeInitials: form.assignee.split(' ').map((w) => w[0]).join('').slice(0, 2), status: 'Backlog', priority: form.priority as any, due: new Date(form.due).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), project: form.project },
      ...current,
    ]);
    setOpen(false);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-3xl border border-panel bg-card p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-display font-semibold text-body">Task Board</p>
          <p className="mt-2 text-sm text-muted">Track work across every sprint.</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent2">
          <Plus className="h-4 w-4" /> Add Task
        </button>
      </div>

      <div className="grid gap-5 xl:grid-cols-4">
        {columns.map((column) => (
          <div key={column.key} className="rounded-3xl border border-panel bg-card p-4 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">{column.label}</p>
              <Badge variant={column.key === 'Done' ? 'success' : column.key === 'In Review' ? 'warning' : column.key === 'In Progress' ? 'info' : 'default'}>{grouped[column.key].length}</Badge>
            </div>
            <div className="space-y-4">
              {grouped[column.key].map((task) => (
                <div key={task.id} className="rounded-[28px] border border-panel bg-card p-4 shadow-sm transition hover:border-panel">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-body">{task.title}</p>
                      <p className="mt-2 text-sm text-muted">{task.project}</p>
                    </div>
                    <Badge variant={task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'success'}>{task.priority}</Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 text-sm text-muted">
                    <div className="inline-flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-panel text-sm font-semibold text-body">{task.assigneeInitials}</div>
                      <span>{task.assignee}</span>
                    </div>
                    <span>{task.due}</span>
                  </div>
                  {task.progress !== undefined && (
                    <div className="mt-4 h-2 rounded-full bg-panel">
                      <div className="h-2 rounded-full bg-cyan-400" style={{ width: `${task.progress}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title="Create new task"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Create</Button>
          </>
        }
      >
        <div className="grid gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-muted">Title</label>
            <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" placeholder="Task headline" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-muted">Description</label>
            <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" rows={4} placeholder="Details about the task" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-muted">
              Assignee
              <select value={form.assignee} onChange={(e) => setForm((f) => ({ ...f, assignee: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none">
                <option>Nandini Reddy</option>
                <option>Karan Mehta</option>
                <option>Deepa Menon</option>
                <option>Mira Singh</option>
              </select>
            </label>
            <label className="block text-sm text-muted">
              Priority
              <select value={form.priority} onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-muted">
              Due date
              <input type="date" value={form.due} onChange={(e) => setForm((f) => ({ ...f, due: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
            </label>
            <label className="block text-sm text-muted">
              Project
              <select value={form.project} onChange={(e) => setForm((f) => ({ ...f, project: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none">
                <option>Aura CRM</option>
                <option>Neptune Launch</option>
                <option>Pulse Alerts</option>
              </select>
            </label>
          </div>
        </div>
      </Modal>
    </section>
  );
}

