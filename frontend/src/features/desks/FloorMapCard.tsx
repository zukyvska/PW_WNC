import type { DeskWithStatus } from '../../types';
import DeskMap from './DeskMap';
import Legend from './Legend';

interface FloorMapCardProps {
  desks: DeskWithStatus[];
  floorLabel: string;
  selectedId: number | null;
  onlyFree: boolean;
  onToggleOnlyFree: () => void;
  onSelect: (id: number) => void;
}

export default function FloorMapCard({
  desks,
  floorLabel,
  selectedId,
  onlyFree,
  onToggleOnlyFree,
  onSelect,
}: FloorMapCardProps) {
  const freeCount = desks.filter((d) => d.status === 'free').length;

  return (
    <section className="rounded-2xl border border-cream-200 bg-white">
      <div className="flex flex-wrap items-start justify-between gap-4 px-6 pt-6">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">Znajdź swoją przestrzeń</h2>
            <span className="rounded-md border border-cream-200 px-2 py-0.5 text-xs text-muted">
              {floorLabel}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-2 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-moss-500" aria-hidden="true" />
            <span className="font-medium text-moss-600" aria-live="polite">
              {freeCount} wolnych biurek
            </span>
            <span aria-hidden="true">·</span>
            {desks.length} biurek na piętrze
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={onlyFree}
          onClick={onToggleOnlyFree}
          className="flex items-center gap-2 text-xs text-muted"
        >
          Tylko wolne
          <span
            className={`relative inline-block h-5 w-9 rounded-full transition ${
              onlyFree ? 'bg-moss-600' : 'bg-cream-300'
            }`}
            aria-hidden="true"
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                onlyFree ? 'left-[18px]' : 'left-0.5'
              }`}
            />
          </span>
        </button>
      </div>

      <div className="mx-4 mt-4 rounded-xl bg-cream-50 p-2 sm:p-4">
        <p className="mb-2 inline-block rounded-lg border border-cream-200 bg-white px-3 py-1.5 text-xs text-muted">
          Kliknij biurko na planie, aby je wybrać
        </p>
        <DeskMap desks={desks} selectedId={selectedId} onlyFree={onlyFree} onSelect={onSelect} />
      </div>

      <div className="px-6 py-4">
        <Legend />
      </div>
    </section>
  );
}
