import { useMemo } from 'react';
import { CalendarCheck, Eye } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { mockEmployees } from '../data/mockEmployees';

const attendanceStatuses = ['All', 'Present', 'Absent', 'WFH', 'Half-Day'] as const;

type FilterOption = (typeof attendanceStatuses)[number];

const employeeRecords = mockEmployees.map((employee, index) => ({
  ...employee,
  checkIn: ['09:03 AM', '09:15 AM', '10:20 AM', '09:02 AM', '09:12 AM', '09:08 AM', '10:00 AM', '09:04 AM'][index % 8],
  checkOut: ['06:10 PM', '06:20 PM', '05:45 PM', '06:05 PM', '06:15 PM', '06:00 PM', '05:50 PM', '06:12 PM'][index % 8],
  status: ['Present', 'Absent', 'WFH', 'Present', 'Half-Day', 'Present', 'WFH', 'Present'][index % 8] as const,
}));

interface AttendanceProps {
  onNavigate: (page: string) => void;
  onViewEmployee: (employeeId: string) => void;
}

export function Attendance({ onNavigate, onViewEmployee }: AttendanceProps) {
  const [filter, setFilter] = useLocalStorage<FilterOption>('automaitee-attendance-filter', 'All');

  const filteredRecords = useMemo(() => {
    if (filter === 'All') return employeeRecords;
    return employeeRecords.filter((record) => record.status === filter);
  }, [filter]);

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-3xl border border-panel bg-card p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-display font-semibold text-body">Attendance Management</p>
          <p className="mt-2 text-sm text-muted">Review daily attendance and manage exceptions.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent2 hover:shadow-sm">Mark Attendance</button>
          <input type="date" className="rounded-2xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm uppercase tracking-[0.18em] text-muted">Total Working Days</p>
          <p className="mt-3 text-3xl font-semibold text-body">22</p>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.18em] text-muted">Avg Attendance</p>
          <p className="mt-3 text-3xl font-semibold text-body">92%</p>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.18em] text-muted">Most Absent</p>
          <p className="mt-3 text-3xl font-semibold text-body">Mira Singh</p>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.18em] text-muted">Perfect Attendance</p>
          <p className="mt-3 text-3xl font-semibold text-body">8</p>
        </Card>
      </div>

      <div className="rounded-3xl border border-panel bg-card p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap gap-2">
            {attendanceStatuses.map((option) => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${filter === option ? 'bg-accent text-white' : 'bg-panel text-muted hover:bg-surface'}`}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl bg-panel px-4 py-2 text-sm text-muted">
            <CalendarCheck className="h-4 w-4 text-cyan-300" />
            View period: June 2026
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3 text-left">
            <thead>
              <tr className="text-xs uppercase tracking-[0.25em] text-muted">
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Check-In</th>
                <th className="px-4 py-3">Check-Out</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id} className="rounded-3xl border border-panel bg-card text-sm text-body shadow-sm">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface text-sm font-semibold text-body">{record.initials}</div>
                      <div>
                        <p className="font-semibold text-body">{record.name}</p>
                        <p className="text-xs text-muted">{record.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-body">{record.department}</td>
                  <td className="px-4 py-4 text-body">{record.checkIn}</td>
                  <td className="px-4 py-4 text-body">{record.checkOut}</td>
                  <td className="px-4 py-4">
                    <Badge variant={record.status === 'Present' ? 'success' : record.status === 'Absent' ? 'danger' : record.status === 'WFH' ? 'info' : 'warning'}>{record.status}</Badge>
                  </td>
                  <td className="px-4 py-4">
                    <button onClick={() => onViewEmployee(record.id)} className="rounded-2xl border border-panel bg-surface px-4 py-2 text-sm font-semibold text-body transition hover:bg-panel hover:shadow-sm">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

