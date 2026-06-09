import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
  active: string;
  setActive: (page: string) => void;
  mobileOpen: boolean;
  setMobileOpen: (state: boolean) => void;
}

export function Layout({ children, active, setActive, mobileOpen, setMobileOpen }: LayoutProps) {
  return (
    <div className="min-h-screen bg-page text-body">
      <Sidebar active={active} setActive={setActive} collapsed={false} />
      <div className="min-h-screen transition-all duration-300 lg:ml-72">
        <Navbar onOpenMobile={() => setMobileOpen(true)} />
        <main className="mx-auto max-w-[1400px] px-5 pb-8 pt-6">{children}</main>
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-panel/30 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="h-full w-72 bg-panel p-5" onClick={(e) => e.stopPropagation()}>
            <Sidebar active={active} setActive={(page) => { setActive(page); setMobileOpen(false); }} collapsed={false} mobile />
          </div>
        </div>
      )}
    </div>
  );
}

