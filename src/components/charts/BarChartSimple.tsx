import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { name: 'Eng', value: 94 },
  { name: 'Design', value: 88 },
  { name: 'Sales', value: 92 },
  { name: 'Support', value: 90 },
  { name: 'Mgmt', value: 96 },
];

export function BarChartSimple() {
  return (
    <div className="h-[280px] rounded-[28px] border border-panel bg-card p-5 shadow-card">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-body">Department Attendance</h3>
        <p className="text-sm text-muted">Attendance performance across teams</p>
      </div>
      <ResponsiveContainer width="100%" height={210}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} horizontal={false} />
          <XAxis type="number" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis dataKey="name" type="category" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <Bar dataKey="value" fill="#3B82F6" radius={[10, 10, 10, 10]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

