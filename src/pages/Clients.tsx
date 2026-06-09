import { useMemo, useState } from 'react';
import { Plus, Briefcase, Eye, Pencil } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { mockClients } from '../data/mockClients';

const serviceOptions = ['AI Automation', 'Full Funnel Systems', 'Starter Package', 'Pro Package', 'SilentChurn for Salons'];
const managers = ['Deepa Menon', 'Arjun Kapoor', 'Nandini Reddy', 'Pooja Nair'];

interface ClientsProps {
  onNavigate: (page: string) => void;
}

export function Clients({ onNavigate }: ClientsProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ company: '', contact: '', email: '', phone: '', industry: 'Beauty Salons', services: ['AI Automation'], manager: 'Deepa Menon', lead: 'Nandini Reddy' });

  const serviceOptionsMemo = useMemo(() => serviceOptions, []);

  const handleToggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-3xl border border-panel bg-card p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-display font-semibold text-body">Client Management</p>
          <p className="mt-2 text-sm text-muted">Onboard and monitor ongoing client relationships.</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent2">
          <Plus className="h-4 w-4" /> Onboard New Client
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {mockClients.map((client) => (
          <Card key={client.id} className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-14 w-14 items-center justify-center rounded-3xl text-lg font-semibold text-white ${client.color}`}>{client.initials}</div>
                <div>
                  <p className="text-lg font-semibold text-body">{client.company}</p>
                  <p className="text-sm text-muted">{client.industry}</p>
                </div>
              </div>
              <Badge variant={client.status === 'Active' ? 'info' : client.status === 'Completed' ? 'success' : 'warning'}>{client.status}</Badge>
            </div>
            <div className="grid gap-3 text-sm text-muted">
              <div className="flex items-center justify-between">
                <span>Account Manager</span>
                <span className="text-body">{client.manager}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Start date</span>
                <span className="text-body">{client.started}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {client.services.map((service) => (
                <Badge key={service} className="bg-panel text-body">{service}</Badge>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => { onNavigate('team'); }} className="inline-flex items-center gap-2 rounded-2xl border border-panel bg-surface px-4 py-2 text-sm font-semibold text-body transition hover:bg-panel hover:shadow-sm">
                <Eye className="h-4 w-4" /> View
              </button>
              <button onClick={() => { onNavigate('settings'); }} className="inline-flex items-center gap-2 rounded-2xl border border-panel bg-surface px-4 py-2 text-sm font-semibold text-body transition hover:bg-panel hover:shadow-sm">
                <Pencil className="h-4 w-4" /> Edit
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={open}
        title="Onboard New Client"
        onClose={() => { setOpen(false); setStep(1); }}
        footer={
          <>
            <Button variant="secondary" onClick={() => { setOpen(false); setStep(1); }}>Cancel</Button>
            {step < 4 ? (
              <Button onClick={() => setStep((current) => current + 1)}>Next</Button>
            ) : (
              <Button onClick={() => { setOpen(false); setStep(1); }}>Submit</Button>
            )}
          </>
        }
      >
        <div className="mb-6 flex items-center gap-3">
          {[1, 2, 3, 4].map((value) => (
            <div key={value} className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${step === value ? 'bg-accent text-white' : 'bg-panel text-muted'}`}>
              {value}
            </div>
          ))}
          <p className="text-sm text-muted">Step {step} of 4</p>
        </div>

        {step === 1 && (
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-muted">
              Company Name
              <input value={form.company} onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" placeholder="Automaitee Labs" />
            </label>
            <label className="block text-sm text-muted">
              Contact Person
              <input value={form.contact} onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" placeholder="Ananya Roy" />
            </label>
            <label className="block text-sm text-muted">
              Email
              <input value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" placeholder="contact@company.com" />
            </label>
            <label className="block text-sm text-muted">
              Phone
              <input value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none" placeholder="+91 98765 43210" />
            </label>
            <label className="block text-sm text-muted md:col-span-2">
              Industry
              <select value={form.industry} onChange={(e) => setForm((prev) => ({ ...prev, industry: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none">
                <option>Beauty Salons</option>
                <option>Hospitality & Food Services</option>
                <option>Healthcare & Wellness</option>
                <option>Gyms & Fitness Studios</option>
                <option>Education & Training</option>
                <option>Rental & Property Businesses</option>
                <option>Marketing & Advertising</option>
              </select>
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-4">
            <p className="text-sm text-muted">Select the services this client will onboard for.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {serviceOptionsMemo.map((service) => (
                <button
                  key={service}
                  onClick={() => handleToggleService(service)}
                  className={`rounded-3xl border px-4 py-3 text-left text-sm transition ${form.services.includes(service) ? 'border-cyan-400 bg-cyan-500/10 text-body' : 'border-panel bg-surface text-muted hover:border-surface'}`}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-muted">
              Account Manager
              <select value={form.manager} onChange={(e) => setForm((prev) => ({ ...prev, manager: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none">
                {managers.map((manager) => (<option key={manager}>{manager}</option>))}
              </select>
            </label>
            <label className="block text-sm text-muted">
              Project Lead
              <select value={form.lead} onChange={(e) => setForm((prev) => ({ ...prev, lead: e.target.value }))} className="mt-2 w-full rounded-3xl border border-panel bg-surface px-4 py-3 text-sm text-body outline-none">
                {managers.map((manager) => (<option key={manager}>{manager}</option>))}
              </select>
            </label>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 rounded-3xl border border-panel bg-surface p-5 text-sm text-body">
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="text-muted">Company</p>
                <p className="text-body">{form.company || '—'}</p>
              </div>
              <div>
                <p className="text-muted">Contact</p>
                <p className="text-body">{form.contact || '—'}</p>
              </div>
              <div>
                <p className="text-muted">Email</p>
                <p className="text-body">{form.email || '—'}</p>
              </div>
              <div>
                <p className="text-muted">Industry</p>
                <p className="text-body">{form.industry}</p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="text-muted">Services</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {form.services.map((service) => <Badge key={service}>{service}</Badge>)}
                </div>
              </div>
              <div>
                <p className="text-muted">Team</p>
                <p className="text-body">Manager: {form.manager}, Lead: {form.lead}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

