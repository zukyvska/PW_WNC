export type Page = 'desks' | 'reservations';

export type DeskStatus = 'free' | 'occupied' | 'mine';

export type DeskZone = 'quiet' | 'open';

export interface Desk {
  id: number;
  label: string;
  floor: number;
  zone: DeskZone;
  /** pozycja na planie SVG (viewBox) */
  x: number;
  y: number;
  amenities: string[];
}

export interface DeskWithStatus extends Desk {
  status: DeskStatus;
}

/** Rezerwacja całodniowa (MVP). Data w formacie YYYY-MM-DD. */
export interface Reservation {
  deskId: number;
  floor: number;
  date: string;
}

export interface Floor {
  id: number;
  label: string;
}

export type UserRole = 'user' | 'admin';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

/** Wynik logowania: token JWT + dane zalogowanego użytkownika. */
export interface AuthResult {
  token: string;
  user: User;
}