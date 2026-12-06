import { FLOORS } from '../../data/mock';
import { todayIso } from '../../lib/date';
import { CalendarIcon } from '../../components/icons';

interface FiltersBarProps {
  date: string;
  floor: number;
  onDateChange: (date: string) => void;
  onFloorChange: (floor: number) => void;
}

export default function FiltersBar({ date, floor, onDateChange, onFloorChange }: FiltersBarProps) {
  return (
    <section
      aria-label="Filtry"
      className="flex flex-col gap-6 rounded-2xl border border-cream-200 bg-white px-5 py-5 sm:flex-row sm:items-center"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-100 text-muted">
          <CalendarIcon className="h-5 w-5" />
        </div>
        <div>
          <label htmlFor="work-date" className="block text-xs text-muted">
            Kiedy pracujesz z biura?
          </label>
          <input
            id="work-date"
            type="date"
            value={date}
            min={todayIso()}
            onChange={(e) => {
              if (e.target.value) onDateChange(e.target.value);
            }}
            className="mt-0.5 bg-transparent text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-moss-500"
          />
        </div>
      </div>

      <div className="hidden h-10 w-px bg-cream-200 sm:block" aria-hidden="true" />

      <div>
        <p id="floor-label" className="text-xs text-muted">
          Wybierz piętro
        </p>
        <div role="tablist" aria-labelledby="floor-label" className="mt-1 flex flex-wrap gap-1">
          {FLOORS.map((f) => {
            const active = f.id === floor;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFloorChange(f.id)}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${
                  active ? 'bg-moss-100 font-medium text-moss-900' : 'text-muted hover:bg-cream-100'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
