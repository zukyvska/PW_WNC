import { useMemo, useState } from 'react';
import type { DeskWithStatus, Page, Reservation, User } from './types';
import { FLOORS, buildDesks, occupiedDeskIds } from './data/mock';
import { todayIso } from './lib/date';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import FiltersBar from './features/desks/FiltersBar';
import FloorMapCard from './features/desks/FloorMapCard';
import DeskDetails from './features/desks/DeskDetails';
import ReservationsPage from './features/reservations/ReservationsPage';
import { PinIcon } from './components/icons';
import { useAuth } from './features/auth/AuthContext';

interface WorkspaceProps {
  user: User;
}

export default function Workspace({ user }: WorkspaceProps) {
  const { logout } = useAuth();
  const [page, setPage] = useState<Page>('desks');
  const [date, setDate] = useState<string>(todayIso);
  const [floor, setFloor] = useState<number>(2);
  const [onlyFree, setOnlyFree] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  // Rezerwacje trzymane lokalnie (do czasu podłączenia backendu).
  const [reservations, setReservations] = useState<Reservation[]>([]);

  const desks = useMemo<DeskWithStatus[]>(() => {
    const occupied = occupiedDeskIds(floor, date);
    return buildDesks(floor).map((desk) => {
      const mine = reservations.some(
        (r) => r.deskId === desk.id && r.floor === floor && r.date === date,
      );
      const status = mine ? 'mine' : occupied.has(desk.id) ? 'occupied' : 'free';
      return { ...desk, status };
    });
  }, [floor, date, reservations]);

  const selectedDesk = desks.find((d) => d.id === selectedId) ?? null;
  // Zasada MVP: jedno biurko na jeden dzień na użytkownika.
  const reservationOnDate = reservations.find((r) => r.date === date);
  const floorLabel = FLOORS.find((f) => f.id === floor)?.label ?? '';

  const changeDate = (value: string) => {
    setDate(value);
    setSelectedId(null);
  };

  const changeFloor = (value: number) => {
    setFloor(value);
    setSelectedId(null);
  };

  const reserve = () => {
    if (!selectedDesk || selectedDesk.status !== 'free' || reservationOnDate) return;
    setReservations((prev) => [...prev, { deskId: selectedDesk.id, floor, date }]);
  };

  const cancel = (target: Reservation) => {
    setReservations((prev) =>
      prev.filter(
        (r) => !(r.deskId === target.deskId && r.floor === target.floor && r.date === target.date),
      ),
    );
  };

  return (
    <div className="min-h-screen bg-cream-50 lg:flex">
      <Sidebar
        page={page}
        onNavigate={setPage}
        reservationCount={reservations.length}
        user={user}
      />

      <div className="min-w-0 flex-1">
        <Topbar page={page} onNavigate={setPage} user={user} onLogout={logout} />

        <main className="px-6 py-8 lg:px-10">
          {page === 'desks' && (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    Pracuj po swojemu
                  </p>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight">
                    Twoje miejsce na dobry dzień.
                  </h1>
                  <p className="mt-2 text-sm text-muted">
                    Wybierz biurko, usiądź wygodnie i zrób przestrzeń na swoje pomysły.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-cream-200 bg-white px-4 py-3 text-sm text-muted">
                  <PinIcon />
                  Warszawa, Centrum
                </div>
              </div>

              <div className="mt-8">
                <FiltersBar
                  date={date}
                  floor={floor}
                  onDateChange={changeDate}
                  onFloorChange={changeFloor}
                />
              </div>

              <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                <FloorMapCard
                  desks={desks}
                  floorLabel={floorLabel}
                  selectedId={selectedId}
                  onlyFree={onlyFree}
                  onToggleOnlyFree={() => setOnlyFree((v) => !v)}
                  onSelect={setSelectedId}
                />
                <DeskDetails
                  desk={selectedDesk}
                  date={date}
                  reservationOnDate={reservationOnDate}
                  onReserve={reserve}
                  onCancel={() => selectedDesk && cancel({ deskId: selectedDesk.id, floor, date })}
                />
              </div>
            </>
          )}

          {page === 'reservations' && (
            <ReservationsPage reservations={reservations} onCancel={cancel} />
          )}
        </main>
      </div>
    </div>
  );
}