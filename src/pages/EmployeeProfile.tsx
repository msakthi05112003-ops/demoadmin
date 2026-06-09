import { ArrowLeft } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { mockEmployees } from '../data/mockEmployees';

interface EmployeeProfileProps {
  employeeId: string | null;
  onBack: () => void;
}

const statusVariant = {
  Online: 'success',
  Away: 'warning',
  Offline: 'default',
} as const;

export function EmployeeProfile({ employeeId, onBack }: EmployeeProfileProps) {
  const employee = mockEmployees.find((item) => item.id === employeeId);

  if (!employee) {
    return (
      <section className="space-y-5">
        <button onClick={onBack} className="inline-flex items-center gap-2 rounded-2xl bg-panel px-4 py-3 text-sm font-semibold text-body hover:bg-surface">
          <ArrowLeft className="h-4 w-4" />
          Back to team
        </button>
        <Card>
          <p className="text-lg font-semibold text-body">Employee not found</p>
          <p className="mt-2 text-sm text-muted">Please select a team member from the Team page.</p>
        </Card>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <button onClick={onBack} className="inline-flex items-center gap-2 rounded-2xl border border-panel bg-surface px-4 py-3 text-sm font-semibold text-body hover:bg-panel">
        <ArrowLeft className="h-4 w-4" />
        Back to team
      </button>

      <Card className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start">
        <div className="space-y-6 rounded-[28px] border border-panel bg-panel p-8">
          <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-accent text-3xl font-semibold text-white">
            {employee.initials}
          </div>
          <div>
            <p className="text-2xl font-semibold text-body">{employee.name}</p>
            <p className="mt-1 text-sm text-muted">{employee.role}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-panel text-body">{employee.department}</Badge>
            <Badge variant={statusVariant[employee.status]}>{employee.status}</Badge>
          </div>
          <div className="grid gap-3 rounded-3xl border border-panel bg-card p-4">
            <div className="flex items-center justify-between text-sm text-muted">
              <span>Attendance</span>
              <span className="text-body">{employee.attendance}%</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted">
              <span>Tasks</span>
              <span className="text-body">{employee.tasks}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-panel bg-card p-6">
            <h2 className="text-lg font-semibold text-body">Skills & details</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {employee.skills.map((skill) => (
                <Badge key={skill} className="bg-panel text-body">{skill}</Badge>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-panel bg-card p-6">
            <h2 className="text-lg font-semibold text-body">About {employee.name.split(' ')[0]}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              This profile view shows the employee's current team status, attendance performance, and primary responsibilities.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
