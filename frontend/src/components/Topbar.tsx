import type { Page } from '../types';
import { CURRENT_USER } from '../data/mock';

interface TopbarProps {
  page: Page;
  onNavigate: (page: Page) => void;
}

const PAGE_TITLES: Record<Page, string> = {
  desks: 'Biurka',
  reservations: 'Moje rezerwacje',
};

export default function Topbar({ page, onNavigate }: TopbarProps) {
  return (
    <header className="flex items-center justify-between border-b border-cream-200 bg-cream-50 px-6 py-5 lg:px-10">
      <div className="flex items-center gap-4">
        <nav aria-label="Ścieżka" className="hidden items-center gap-3 text-sm text-muted sm:flex">
          <span>Twoja przestrzeń</span>
          <span aria-hidden="true">›</span>
          <span className="font-medium text-moss-900">{PAGE_TITLES[page]}</span>
        </nav>

        {/* Nawigacja mobilna (sidebar jest ukryty poniżej lg) */}
        <div className="flex gap-2 lg:hidden">
          {(Object.keys(PAGE_TITLES) as Page[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={page === id ? 'page' : undefined}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                page === id ? 'bg-moss-100 text-moss-900' : 'text-muted'
              }`}
            >
              {PAGE_TITLES[id]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden items-center gap-2 text-sm text-muted sm:flex">
          <span className="h-2 w-2 rounded-full bg-moss-500" aria-hidden="true" />
          Biuro otwarte
        </span>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-200 text-sm font-semibold"
          title={CURRENT_USER.name}
        >
          {CURRENT_USER.initials}
        </div>
      </div>
    </header>
  );
}
