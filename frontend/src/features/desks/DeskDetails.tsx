import type { DeskWithStatus, Reservation } from '../../types';
import { FLOORS, WORK_HOURS, ZONE_LABELS } from '../../data/mock';
import { formatDatePl } from '../../lib/date';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CoffeeIcon,
  MonitorIcon,
  PinIcon,
  SunIcon,
} from '../../components/icons';

interface DeskDetailsProps {
  desk: DeskWithStatus | null;
  date: string;
  /** rezerwacja użytkownika na wybrany dzień (jeśli już ją ma) */
  reservationOnDate: Reservation | undefined;
  onReserve: () => void;
  onCancel: () => void;
}

function AmenityIcon({ name }: { name: string }) {
  if (name.startsWith('Monitor')) return <MonitorIcon />;
  if (name.startsWith('Jasna')) return <SunIcon />;
  if (name.startsWith('Blisko')) return <CoffeeIcon />;
  return <CheckIcon />;
}

function floorLabel(floor: number): string {
  return FLOORS.find((f) => f.id === floor)?.label ?? `${floor}. piętro`;
}

function DeskIllustration() {
  return (
    <svg viewBox="0 0 240 120" className="w-full rounded-xl bg-moss-50" aria-hidden="true">
      <rect x="40" y="70" width="160" height="8" rx="2" fill="#d2b48c" />
      <rect x="48" y="78" width="5" height="34" fill="#b5b09c" />
      <rect x="187" y="78" width="5" height="34" fill="#b5b09c" />
      <rect x="95" y="30" width="50" height="34" rx="3" fill="#5a6358" />
      <rect x="116" y="64" width="8" height="6" fill="#8a9384" />
      <rect x="102" y="82" width="36" height="26" rx="10" fill="#a9c08a" />
      <rect x="24" y="48" width="14" height="22" rx="3" fill="#d9b8a0" />
      <path d="M31 48c-8-6-8-16-2-20 2 8 4 12 2 20zM31 48c8-6 8-16 2-20-2 8-4 12-2 20z" fill="#7a9a56" />
    </svg>
  );
}

export default function DeskDetails({
  desk,
  date,
  reservationOnDate,
  onReserve,
  onCancel,
}: DeskDetailsProps) {
  return (
    <aside
      aria-label="Szczegóły biurka"
      className="rounded-2xl border border-cream-200 bg-white p-6"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        Twoje miejsce do pracy
      </p>

      {!desk && (
        <p className="mt-6 rounded-xl bg-cream-50 px-4 py-8 text-center text-sm text-muted">
          Wybierz wolne biurko na planie, aby zobaczyć szczegóły i zarezerwować.
        </p>
      )}

      {desk && (
        <div className="mt-4" aria-live="polite">
          <DeskIllustration />

          <div className="mt-5 flex items-start justify-between gap-3">
            <h3 className="text-2xl font-semibold tracking-tight">Biurko {desk.label}</h3>
            <span
              className={`mt-1 rounded-md px-2 py-1 text-xs font-medium ${
                desk.status === 'mine' ? 'bg-moss-700 text-white' : 'bg-moss-100 text-moss-700'
              }`}
            >
              {desk.status === 'mine' ? 'Twoja rezerwacja' : 'Dostępne'}
            </span>
          </div>

          <p className="mt-2 flex items-center gap-2 text-xs text-muted">
            <PinIcon className="h-3.5 w-3.5" />
            {floorLabel(desk.floor)} · {ZONE_LABELS[desk.zone]}
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 text-xs text-muted">
            {desk.amenities.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <AmenityIcon name={a} />
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-3 border-t border-cream-200 pt-5 text-sm">
            <p className="flex items-center gap-3">
              <CalendarIcon className="h-4 w-4 text-muted" />
              {formatDatePl(date)}
            </p>
            <p className="flex items-center gap-3">
              <ClockIcon className="h-4 w-4 text-muted" />
              <span>
                Cały dzień <span className="text-muted">· {WORK_HOURS}</span>
              </span>
            </p>
          </div>

          {desk.status === 'free' && !reservationOnDate && (
            <button
              type="button"
              onClick={onReserve}
              className="mt-6 flex w-full items-center justify-between rounded-xl bg-clay-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-clay-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600"
            >
              Zarezerwuj biurko
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          )}

          {desk.status === 'free' && reservationOnDate && (
            <p className="mt-6 rounded-xl bg-cream-100 px-4 py-3 text-sm text-muted">
              Masz już rezerwację na ten dzień: biurko{' '}
              {String(reservationOnDate.deskId).padStart(2, '0')},{' '}
              {floorLabel(reservationOnDate.floor)}. Anuluj ją, aby zarezerwować inne.
            </p>
          )}

          {desk.status === 'mine' && (
            <button
              type="button"
              onClick={onCancel}
              className="mt-6 w-full rounded-xl border border-brick-600 px-5 py-3.5 text-sm font-semibold text-brick-600 transition hover:bg-brick-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick-600"
            >
              Anuluj rezerwację
            </button>
          )}

          <p className="mt-3 text-center text-xs text-muted">
            Twoje plany się zmieniły? Anuluj w każdej chwili.
          </p>
        </div>
      )}
    </aside>
  );
}
