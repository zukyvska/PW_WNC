import type { Reservation } from '../../types';
import { FLOORS, WORK_HOURS } from '../../data/mock';
import { formatDatePl } from '../../lib/date';

interface ReservationsPageProps {
  reservations: Reservation[];
  onCancel: (reservation: Reservation) => void;
}

export default function ReservationsPage({ reservations, onCancel }: ReservationsPageProps) {
  const sorted = [...reservations].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        Twoje plany
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Moje rezerwacje</h1>

      {sorted.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-cream-200 bg-white px-6 py-12 text-center text-sm text-muted">
          Nie masz jeszcze żadnych rezerwacji. Wybierz biurko na planie piętra.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {sorted.map((r) => (
            <li
              key={`${r.date}-${r.floor}-${r.deskId}`}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cream-200 bg-white px-6 py-5"
            >
              <div>
                <p className="font-semibold">
                  Biurko {String(r.deskId).padStart(2, '0')} ·{' '}
                  {FLOORS.find((f) => f.id === r.floor)?.label}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {formatDatePl(r.date)} · Cały dzień · {WORK_HOURS}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCancel(r)}
                className="rounded-xl border border-brick-600 px-4 py-2 text-sm font-medium text-brick-600 transition hover:bg-brick-100"
              >
                Anuluj
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
