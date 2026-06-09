import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { name: 'Mon', Present: 23, Absent: 1 },
  { name: 'Tue', Present: 22, Absent: 2 },
  { name: 'Wed', Present: 21, Absent: 3 },
  { name: 'Thu', Present: 24, Absent: 0 },
  { name: 'Fri', Present: 23, Absent: 1 },
];

export function AttendanceChart() {
  return (
    <div className="h-[320px] rounded-[28px] border border-panel bg-card p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-body">Weekly Attendance</h3>
          <p className="text-sm text-muted">Present vs absent trend across the team</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <Legend wrapperStyle={{ color: 'var(--muted)', paddingTop: '8px' }} height={40} />
          <Bar dataKey="Present" fill="#3B82F6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Absent" fill="#EF4444" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

