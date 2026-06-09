import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useLocalStorage } from '../hooks/useLocalStorage';

const sections = ['Profile', 'Company', 'Notifications', 'Access Control', 'Integrations', 'Billing'] as const;

export function Settings() {
  const [active, setActive] = useState<typeof sections[number]>('Profile');
  const [profile, setProfile] = useLocalStorage('automaitee-profile', { name: 'Arjun Kapoor', email: 'support@automaitee.com', phone: '+44 20 7946 0958', role: 'Super Admin' });
  const [company, setCompany] = useLocalStorage('automaitee-company', { name: 'Automaitee Digital', tagline: 'Affordable automation for small owner-led businesses', website: 'https://www.automaitee.com', address: 'London, United Kingdom', color: '#3B82F6' });
  const [notifications, setNotifications] = useLocalStorage('automaitee-notifications', { email: true, tasks: true, attendance: true, clients: false, weekly: true });

  return (
    <section className="grid gap-6 xl:grid-cols-[280px_1fr]">
      <div className="space-y-3 rounded-3xl border border-panel bg-card p-6 shadow-card">
        <p className="text-lg font-display font-semibold text-body">Settings</p>
        <div className="space-y-2">
          {sections.map((section) => (
            <button key={section} onClick={() => setActive(section)} className={`w-full rounded-3xl px-4 py-3 text-left text-sm font-semibold transition ${active === section ? 'bg-accent text-white' : 'bg-panel text-muted hover:bg-surface'}`}>
              {section}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {active === 'Profile' && (
          <Card className="space-y-6">
            <div>
              <p className="text-xl font-display font-semibold text-body">Profile</p>
              <p className="mt-2 text-sm text-muted">Update personal details and password.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm text-muted">
                Name
                <input value={profile.name} onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Email
                <input value={profile.email} onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Phone
                <input value={profile.phone} onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Role
                <input value={profile.role} readOnly className="mt-2 w-full rounded-3xl border border-panel bg-card px-4 py-3 text-sm text-muted outline-none" />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm text-muted">
                New Password
                <input type="password" className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Confirm Password
                <input type="password" className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
            </div>
            <Button>Save Changes</Button>
          </Card>
        )}

        {active === 'Company' && (
          <Card className="space-y-6">
            <div>
              <p className="text-xl font-semibold text-body">Company</p>
              <p className="mt-2 text-sm text-muted">Update company settings and branding.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm text-muted">
                Company name
                <input value={company.name} onChange={(e) => setCompany((prev) => ({ ...prev, name: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Tagline
                <input value={company.tagline} onChange={(e) => setCompany((prev) => ({ ...prev, tagline: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Website
                <input value={company.website} onChange={(e) => setCompany((prev) => ({ ...prev, website: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted">
                Address
                <input value={company.address} onChange={(e) => setCompany((prev) => ({ ...prev, address: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" />
              </label>
              <label className="block text-sm text-muted md:col-span-2">
                Primary color
                <input type="color" value={company.color} onChange={(e) => setCompany((prev) => ({ ...prev, color: e.target.value }))} className="mt-2 h-12 w-20 cursor-pointer rounded-2xl border border-panel bg-surface p-2" />
              </label>
            </div>
            <Button>Save company profile</Button>
          </Card>
        )}

        {active === 'Notifications' && (
          <Card className="space-y-6">
            <div>
              <p className="text-xl font-semibold text-body">Notifications</p>
              <p className="mt-2 text-sm text-muted">Control alerts for your team.</p>
            </div>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between rounded-3xl border border-panel bg-surface px-4 py-4">
                  <div>
                    <p className="font-medium text-body">{key === 'email' ? 'Email alerts' : key === 'tasks' ? 'Task reminders' : key === 'attendance' ? 'Attendance alerts' : key === 'clients' ? 'Client updates' : 'Weekly reports'}</p>
                    <p className="text-sm text-muted">{value ? 'Enabled' : 'Disabled'}</p>
                  </div>
                  <button onClick={() => setNotifications((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))} className={`h-9 w-16 rounded-full transition ${value ? 'bg-[color:var(--accent)]' : 'bg-panel'}`}>
                    <span className={`block h-8 w-8 rounded-full bg-surface transition ${value ? 'translate-x-7' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {active === 'Access Control' && (
          <Card className="space-y-6">
            <div>
              <p className="text-xl font-semibold text-body">Access Control</p>
              <p className="mt-2 text-sm text-muted">Role permissions for key features.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-body">
                <thead>
                  <tr className="border-b border-panel text-muted">
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Dashboard</th>
                    <th className="px-4 py-3">Attendance</th>
                    <th className="px-4 py-3">Clients</th>
                    <th className="px-4 py-3">Settings</th>
                  </tr>
                </thead>
                <tbody>
                  {['Super Admin', 'Admin', 'Manager', 'Employee'].map((role) => (
                    <tr key={role} className="border-b border-panel">
                      <td className="px-4 py-4 font-medium text-body">{role}</td>
                      <td className="px-4 py-4">{role !== 'Employee' ? <Badge variant="success">Yes</Badge> : <Badge variant="info">View</Badge>}</td>
                      <td className="px-4 py-4">{role !== 'Employee' ? <Badge variant="success">Yes</Badge> : <Badge variant="success">Yes</Badge>}</td>
                      <td className="px-4 py-4">{role === 'Employee' ? <Badge variant="warning">Limited</Badge> : <Badge variant="success">Yes</Badge>}</td>
                      <td className="px-4 py-4">{role === 'Super Admin' ? <Badge variant="success">Full</Badge> : <Badge variant="default">Restricted</Badge>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {active === 'Integrations' && (
          <Card className="space-y-6">
            <div>
              <p className="text-xl font-semibold text-body">Integrations</p>
              <p className="mt-2 text-sm text-muted">Manage platform connections and automations.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {['Slack', 'Zapier', 'Google Workspace', 'Microsoft Teams'].map((integration) => (
                <div key={integration} className="rounded-3xl border border-panel bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-body">{integration}</p>
                    <Badge variant="success">Connected</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted">Automate notifications and workflows across tools.</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {active === 'Billing' && (
          <Card className="space-y-6">
            <div>
              <p className="text-xl font-semibold text-body">Billing</p>
              <p className="mt-2 text-sm text-muted">Review invoices and subscription settings.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-panel bg-surface p-4">
                <p className="text-sm text-muted">Current plan</p>
                <p className="mt-3 text-lg font-semibold text-body">Enterprise</p>
              </div>
              <div className="rounded-3xl border border-panel bg-surface p-4">
                <p className="text-sm text-muted">Next invoice</p>
                <p className="mt-3 text-lg font-semibold text-body">₹12,000</p>
              </div>
            </div>
            <Button>Update billing info</Button>
          </Card>
        )}
      </div>
    </section>
  );
}

