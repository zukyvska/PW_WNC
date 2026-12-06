import type { ReactNode } from 'react';
import type { Page, User } from '../types';
import { initialsOf, roleLabel } from '../lib/user';
import Logo from './Logo';
import { CalendarIcon, GridIcon, HelpIcon } from './icons';

interface SidebarProps {
  page: Page;
  onNavigate: (page: Page) => void;
  reservationCount: number;
  user: User;
}

interface NavItem {
  id: Page;
  label: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'desks', label: 'Biurka', icon: <GridIcon className="h-5 w-5" /> },
  { id: 'reservations', label: 'Moje rezerwacje', icon: <CalendarIcon className="h-5 w-5" /> },
];

export default function Sidebar({ page, onNavigate, reservationCount, user }: SidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-cream-200 bg-cream-50 px-5 py-8 lg:flex">
      <Logo />

      <div className="mt-8 flex items-center gap-3 rounded-xl border border-cream-200 bg-white px-3 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-moss-100 font-semibold text-moss-700">
          S
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Studio Workspace</p>
          <p className="truncate text-xs text-muted">Twoja przestrzeń do pracy</p>
        </div>
      </div>

      <p className="mt-8 px-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        Twoja przestrzeń
      </p>
      <nav className="mt-3 flex flex-col gap-1" aria-label="Główna nawigacja">
        {NAV_ITEMS.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                active ? 'bg-moss-100 text-moss-900' : 'text-muted hover:bg-cream-100'
              }`}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {item.id === 'reservations' && reservationCount > 0 && (
                <span className="rounded-full bg-moss-700 px-2 py-0.5 text-xs text-white">
                  {reservationCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted hover:bg-cream-100"
        >
          <HelpIcon className="h-5 w-5" />
          Pomoc i wsparcie
        </button>
        <div className="flex items-center gap-3 border-t border-cream-200 px-2 pt-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-200 text-sm font-semibold">
            {initialsOf(user.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted">{roleLabel(user.role)}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}