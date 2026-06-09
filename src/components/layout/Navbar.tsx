import { Bell, Moon, Search, Sun, UserCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface NavbarProps {
  onOpenMobile: () => void;
}

export function Navbar({ onOpenMobile }: NavbarProps) {
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('automaitee-theme', 'light');
  const dark = theme === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-panel bg-page/90 px-5 py-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <button onClick={onOpenMobile} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-card text-body hover:bg-panel md:hidden">
          <span className="sr-only">Open menu</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <div className="relative hidden md:flex md:w-[320px]
            items-center rounded-2xl border border-panel bg-card px-4 py-3 text-muted shadow-card">
          <Search className="mr-3 h-4 w-4" />
          <input className="w-full bg-transparent text-sm text-body outline-none placeholder:text-muted" placeholder="Search projects, tasks… ⌘K" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="group relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-card text-body transition hover:bg-panel">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 inline-flex h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-panel" />
        </button>
        <button onClick={() => setTheme(dark ? 'light' : 'dark')} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-card text-body transition hover:bg-panel">
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <button className="inline-flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm text-body shadow-card transition hover:bg-panel">
          <UserCircle2 className="h-5 w-5 text-cyan-400" />
          <span>Arjun K.</span>
        </button>
      </div>
    </header>
  );
}

