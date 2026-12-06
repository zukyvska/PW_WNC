import type { Desk, DeskStatus, DeskZone, Floor } from '../types';

/**
 * DANE TESTOWE – tymczasowo zastępują backend.
 * Docelowo: GET /floors, GET /floors/{id}/resources?date=...
 */

export const FLOORS: Floor[] = [
  { id: 0, label: 'Parter' },
  { id: 1, label: '1. piętro' },
  { id: 2, label: '2. piętro' },
  { id: 3, label: '3. piętro' },
];

export const CURRENT_USER = { name: 'Anna Kowalska', initials: 'AK', role: 'Członek zespołu' };

export const WORK_HOURS = '08:00–18:00';

export const DESK_W = 28;
export const DESK_H = 34;

export const ZONE_LABELS: Record<DeskZone, string> = {
  quiet: 'Strefa cichej pracy',
  open: 'Open space',
};

export const STATUS_LABELS: Record<DeskStatus, string> = {
  free: 'wolne',
  occupied: 'zajęte',
  mine: 'Twoja rezerwacja',
};

// Układ planu: 6 bloków po 8 biurek (2 rzędy x 4), numeracja jak w makiecie 01–48.
const BLOCK_X = [40, 210, 380];
const ROW_Y = [64, 112, 214, 262];
const GAP = 8;

export function buildDesks(floor: number): Desk[] {
  const desks: Desk[] = [];
  for (let block = 0; block < 6; block++) {
    const col = block % 3;
    const isTop = block < 3;
    for (let row = 0; row < 2; row++) {
      for (let c = 0; c < 4; c++) {
        const id = block * 8 + row * 4 + c + 1;
        const amenities = ['Monitor 27"', isTop ? 'Jasna przestrzeń' : 'Blisko kuchni'];
        if (id % 2 === 0) amenities.push('Regulowane biurko');
        desks.push({
          id,
          label: String(id).padStart(2, '0'),
          floor,
          zone: col === 2 ? 'open' : 'quiet',
          x: BLOCK_X[col] + c * (DESK_W + GAP),
          y: ROW_Y[(isTop ? 0 : 2) + row],
          amenities,
        });
      }
    }
  }
  return desks;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministyczny "losowy" zestaw zajętych biurek dla piętra i dnia (ok. 27%). */
export function occupiedDeskIds(floor: number, date: string): Set<number> {
  const occupied = new Set<number>();
  for (let id = 1; id <= 48; id++) {
    if (hash(`${floor}|${date}|${id}`) % 100 < 27) occupied.add(id);
  }
  return occupied;
}
