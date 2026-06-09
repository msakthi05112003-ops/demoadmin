import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { mockEmployees } from '../data/mockEmployees';

const departments = ['All', 'Engineering', 'Design', 'Sales', 'Management', 'Support'] as const;

interface TeamProps {
  onViewProfile: (employeeId: string) => void;
  onNavigate: (page: string) => void;
}

export function Team({ onViewProfile, onNavigate }: TeamProps) {
  const [active, setActive] = useState<typeof departments[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return mockEmployees.filter((employee) => {
      const matchesDepartment = active === 'All' || employee.department === active;
      const matchesQuery = employee.name.toLowerCase().includes(query.toLowerCase()) || employee.role.toLowerCase().includes(query.toLowerCase());
      return matchesDepartment && matchesQuery;
    });
  }, [active, query]);

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-3xl border border-panel bg-card p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-display font-semibold text-body">Team Members</p>
          <p className="mt-2 text-sm text-muted">Browse the core engineering and support teams.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative hidden w-[320px] items-center rounded-2xl border border-panel bg-surface px-4 py-3 text-body md:flex">
            <Search className="mr-3 h-4 w-4 text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search team members" className="w-full bg-transparent text-sm text-body outline-none" />
          </div>
          <button onClick={() => { onNavigate('settings'); }} className="rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent2 hover:shadow-sm">Add Member</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {departments.map((dept) => (
          <button key={dept} onClick={() => setActive(dept)} className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${active === dept ? 'bg-accent text-white' : 'bg-panel text-muted hover:bg-surface'}`}>
            {dept}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((employee) => (
          <Card key={employee.id} className="group relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 opacity-0 transition group-hover:opacity-100"></div>
            <div className="space-y-4 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-accent text-lg font-semibold text-white">{employee.initials}</div>
                <div>
                  <p className="text-lg font-semibold text-body">{employee.name}</p>
                  <p className="text-sm text-muted">{employee.role}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-panel text-body">{employee.department}</Badge>
                <Badge variant={employee.status === 'Online' ? 'success' : employee.status === 'Away' ? 'warning' : 'default'}>{employee.status}</Badge>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-muted">
                {employee.skills.map((skill) => (<span key={skill} className="rounded-2xl bg-panel px-3 py-2 text-body">{skill}</span>))}
              </div>
              <div className="grid gap-2 text-sm text-body">
                <div className="flex items-center justify-between">
                  <span>Tasks</span>
                  <span>{employee.tasks}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Attendance</span>
                  <span>{employee.attendance}%</span>
                </div>
              </div>
              <button onClick={() => onViewProfile(employee.id)} className="w-full rounded-2xl border border-panel bg-surface px-4 py-3 text-sm font-semibold text-body transition hover:bg-panel">
                View Profile
              </button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

