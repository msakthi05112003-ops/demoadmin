import { Activity, CheckCircle2, CalendarDays, Users, ClipboardList } from 'lucide-react';
import { AttendanceChart } from '../components/charts/AttendanceChart';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

const stats = [
  { label: 'Total Employees', value: '24', change: '↑ 2 this month', icon: Users, accent: 'text-cyan-400' },
  { label: 'Active Tasks', value: '38', change: '5 due today', icon: ClipboardList, accent: 'text-blue-400' },
  { label: 'Active Clients', value: '12', change: '↑ 1 this week', icon: CheckCircle2, accent: 'text-emerald-400' },
  { label: 'Attendance Today', value: '21/24', change: '3 absent', icon: CalendarDays, accent: 'text-amber-300' },
];

const feed = [
  { user: 'Nandini Reddy', action: 'updated task', target: 'Deploy bot pipeline', time: '12m ago' },
  { user: 'Mira Singh', action: 'marked present', target: 'Indigo Labs review', time: '34m ago' },
  { user: 'Vikram Joshi', action: 'completed task', target: 'QA regression suite', time: '1h ago' },
  { user: 'Deepa Menon', action: 'added client', target: 'Pulse Retail', time: '2h ago' },
  { user: 'Arjun Kapoor', action: 'approved milestone', target: 'Data Shield', time: '4h ago' },
];

const statuses = [
  { title: 'To Do', count: 14, badge: 'bg-panel text-body' },
  { title: 'In Progress', count: 12, badge: 'bg-[color:var(--accent)]/15 text-accent' },
  { title: 'Done', count: 12, badge: 'bg-emerald-500/15 text-emerald-300' },
];

export function Dashboard() {
  return (
    <section className="space-y-5">
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-muted">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-body">{item.value}</p>
                </div>
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-panel ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-sm text-muted">{item.change}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-5 grid-cols-1 md:grid-cols-[1.4fr_1fr]">
        <AttendanceChart />
        <Card>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-body">Recent Activity</h2>
              <p className="text-sm text-muted">Live updates from the team</p>
            </div>
            <Badge variant="info">Live</Badge>
          </div>
          <div className="space-y-4">
            {feed.map((item, index) => (
              <div key={index} className="rounded-3xl border border-panel bg-surface p-4 transition hover:border-panel">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-body">{item.user}</p>
                    <p className="text-sm text-muted">{item.action} · {item.target}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
        {statuses.map((item) => (
          <Card key={item.title} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{item.title}</p>
                <p className="mt-3 text-3xl font-semibold text-body">{item.count}</p>
              </div>
              <span className={`rounded-3xl px-3 py-1 text-xs font-semibold ${item.badge}`}>{item.title}</span>
            </div>
            <div className="mt-6 h-2 rounded-full bg-panel">
              <div className={`h-2 rounded-full ${item.title === 'To Do' ? 'w-1/2 bg-accent' : item.title === 'In Progress' ? 'w-3/4 bg-cyan-400' : 'w-full bg-emerald-400'}`} />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

