import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { TaskTrendChart } from '../components/charts/TaskTrendChart';
import { BarChartSimple } from '../components/charts/BarChartSimple';

const tabs = ['Attendance', 'Tasks', 'Clients', 'Revenue'] as const;

const punctual = [
  { name: 'Nandini Reddy', days: 21 },
  { name: 'Arjun Kapoor', days: 20 },
  { name: 'Pooja Nair', days: 19 },
  { name: 'Deepa Menon', days: 18 },
  { name: 'Rohit Sharma', days: 17 },
];

const overdue = [
  { title: 'Aura CRM design review', assignee: 'Karan Mehta', due: 'Jun 20' },
  { title: 'Security audit response', assignee: 'Rohit Sharma', due: 'Jun 12' },
  { title: 'Onboarding assets', assignee: 'Mira Singh', due: 'Jun 25' },
];

export function Reports() {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('Attendance');

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-panel bg-card p-6 shadow-card">
        <p className="text-xl font-display font-semibold text-body">Reports & Analytics</p>
        <p className="mt-2 text-sm text-muted">Review metrics and team performance across all operations.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${activeTab === tab ? 'bg-accent text-white' : 'bg-panel text-muted hover:bg-surface'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Attendance' && (
        <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-base font-semibold text-body">Monthly attendance trend</p>
                <p className="text-sm text-muted">Weekly performance against attendance goals.</p>
              </div>
              <Badge variant="info">Live</Badge>
            </div>
            <TaskTrendChart />
          </Card>
          <div className="space-y-5">
            <BarChartSimple />
            <Card>
              <p className="mb-4 text-base font-semibold text-body">Top 5 Most Punctual Employees</p>
              <div className="space-y-3">
                {punctual.map((employee) => (
                  <div key={employee.name} className="flex items-center justify-between rounded-3xl border border-panel bg-surface p-4 text-sm text-body">
                    <div>
                      <p className="font-semibold text-body">{employee.name}</p>
                      <p className="text-xs text-muted">Punctual days</p>
                    </div>
                    <span className="text-body">{employee.days}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'Tasks' && (
        <div className="grid gap-5 xl:grid-cols-2">
          <TaskTrendChart />
          <Card>
            <p className="mb-4 text-base font-semibold text-body">Overdue Tasks</p>
            <div className="space-y-3">
              {overdue.map((item) => (
                <div key={item.title} className="rounded-3xl border border-panel bg-surface p-4 text-sm text-body">
                  <p className="font-semibold text-body">{item.title}</p>
                  <p className="mt-2 text-muted">{item.assignee} · due {item.due}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab !== 'Attendance' && activeTab !== 'Tasks' && (
        <Card className="py-20 text-center">
          <p className="text-lg font-semibold text-body">{activeTab} reports coming soon.</p>
          <p className="mt-3 text-sm text-muted">We are building the next layer of analytics for this section.</p>
        </Card>
      )}
    </section>
  );
}

