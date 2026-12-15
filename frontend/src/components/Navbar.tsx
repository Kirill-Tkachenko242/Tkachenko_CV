import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, Cpu, Menu, Sparkles, Terminal, User, X } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Overview', icon: User },
  { to: '/architecture', label: 'Architecture', icon: Cpu },
  { to: '/ai-matcher', label: 'AI JD Matcher', icon: Sparkles },
  { to: '/terminal', label: 'SSH Terminal', icon: Terminal },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => setApiStatus(response.ok ? 'online' : 'offline'))
      .catch(() => setApiStatus('offline'));
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5 font-mono text-sm font-semibold text-zinc-100">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">KT</span>
          <span>kirill@cloud-cv</span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border border-zinc-700/70 bg-zinc-800/90 text-emerald-400'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 font-mono text-xs sm:flex">
          <Activity className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-zinc-400">API:</span>
          {apiStatus === 'checking' && <span className="text-amber-400">probing...</span>}
          {apiStatus === 'online' && <span className="flex items-center gap-1.5 text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />healthy</span>}
          {apiStatus === 'offline' && <span className="text-rose-400">offline</span>}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-zinc-100 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-zinc-800 bg-[#09090B] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-zinc-800 text-emerald-400' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
