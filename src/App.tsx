import { useMemo, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Layout } from './components/layout/Layout';
import { Attendance } from './pages/Attendance';
import { Clients } from './pages/Clients';
import { Dashboard } from './pages/Dashboard';
import { EmployeeProfile } from './pages/EmployeeProfile';
import { Projects } from './pages/Projects';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { Tasks } from './pages/Tasks';
import { Team } from './pages/Team';

const pageComponents = {
  dashboard: Dashboard,
  attendance: Attendance,
  tasks: Tasks,
  clients: Clients,
  team: Team,
  projects: Projects,
  reports: Reports,
  settings: Settings,
} as const;

type PageKey = keyof typeof pageComponents | 'profile';

export default function App() {
  const [active, setActive] = useLocalStorage<PageKey>('automaitee-active-page', 'dashboard');
  const [profileEmployeeId, setProfileEmployeeId] = useLocalStorage<string | null>('automaitee-profile-employee-id', null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const Page = useMemo(() => (active === 'profile' ? undefined : pageComponents[active]), [active]);

  const navigate = (page: PageKey) => {
    setActive(page);
  };

  const viewEmployeeProfile = (id: string) => {
    setProfileEmployeeId(id);
    setActive('profile');
  };

  return (
    <div className="min-h-screen bg-page font-body text-body">
      <Layout active={active} setActive={(page) => navigate(page as PageKey)} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}>
        {active === 'team' ? (
          <Team onViewProfile={viewEmployeeProfile} onNavigate={navigate} />
        ) : active === 'attendance' ? (
          <Attendance onNavigate={navigate} onViewEmployee={viewEmployeeProfile} />
        ) : active === 'clients' ? (
          <Clients onNavigate={navigate} />
        ) : active === 'projects' ? (
          <Projects onNavigate={navigate} />
        ) : active === 'settings' ? (
          <Settings />
        ) : active === 'profile' ? (
          <EmployeeProfile employeeId={profileEmployeeId} onBack={() => { setActive('team'); }} />
        ) : (
          Page && <Page />
        )}
      </Layout>
    </div>
  );
}
