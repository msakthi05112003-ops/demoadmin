import { Home, CalendarCheck, ClipboardList, Briefcase, Users, FolderKanban, BarChart3, Settings } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'tasks', label: 'Tasks', icon: ClipboardList },
  { id: 'clients', label: 'Clients', icon: Briefcase },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  active: string;
  setActive: Dispatch<SetStateAction<string>>;
  collapsed: boolean;
  mobile?: boolean;
}

export function Sidebar({ active, setActive, collapsed, mobile = false }: SidebarProps) {
  return (
    <aside className={`${mobile ? 'fixed inset-y-0 left-0 z-30 flex w-72 flex-col' : 'hidden lg:flex fixed inset-y-0 left-0 z-20 flex-col'} bg-panel border-r border-panel transition-all duration-300 ${collapsed ? 'w-20' : 'w-72'}`}>
      <div className={`px-6 ${collapsed ? 'flex h-20 items-center justify-center' : 'flex flex-col gap-1 py-4'}`}>
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-card text-cyan-500 shadow-card">
            ⚡
          </div>
          {!collapsed && (
            <div className="max-w-[200px]">
              <p className="text-lg font-display font-semibold tracking-tight text-body leading-tight whitespace-normal">Automaitee Digital</p>
              <p className="mt-1 text-sm text-muted leading-relaxed">Marketing automation personalised for owner-led businesses</p>
            </div>
          )}
        </div>
      </div>

      <nav className="mt-6 flex-1 overflow-y-auto px-2 pb-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`group relative flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-200 ${isActive ? 'bg-cyan-500/10 text-body shadow-card' : 'text-body hover:bg-panel hover:text-body'}`}
            >
              <span className={`absolute left-0 top-0 h-full w-1 rounded-r-full ${isActive ? 'bg-accent' : 'bg-transparent'}`} />
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span className="font-display font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className={`mb-6 mt-auto rounded-3xl bg-card p-4 shadow-card transition-all duration-300 ${collapsed ? 'mx-2 text-center' : 'mx-4'}`}>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-sm font-semibold text-white">AK</div>
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold text-body">Arjun K.</p>
              <p className="text-xs text-muted">Super Admin</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

