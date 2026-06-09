import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { week: 'Week 1', completed: 56 },
  { week: 'Week 2', completed: 68 },
  { week: 'Week 3', completed: 74 },
  { week: 'Week 4', completed: 82 },
  { week: 'Week 5', completed: 91 },
];

export function TaskTrendChart() {
  return (
    <div className="h-[280px] rounded-[28px] border border-panel bg-card p-5 shadow-card">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-body">Task Completion Rate</h3>
        <p className="text-sm text-muted">Weekly momentum for task delivery</p>
      </div>
      <ResponsiveContainer width="100%" height={210}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorComplete" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.08} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="week" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <Area type="monotone" dataKey="completed" stroke="#06B6D4" strokeWidth={3} fill="url(#colorComplete)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

