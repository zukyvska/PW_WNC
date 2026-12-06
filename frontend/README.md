# deskly – frontend

React + Vite + TypeScript + Tailwind CSS (v3).

## Uruchomienie

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # kontrola typów + build produkcyjny
npm run format   # Prettier
```

## Stan obecny

Aplikacja działa na **danych testowych** (`src/data/mock.ts`), bez backendu.
Rezerwacje są trzymane w stanie Reacta, więc znikają po odświeżeniu strony.

- Rezerwacje są całodniowe (08:00–18:00), jedno biurko na dzień na użytkownika.
- Zajęte biurka na planie mają kreskowanie i czerwonawą ramkę (nie tylko inny kolor).

## Struktura

```
src/
  components/   # Sidebar, Topbar, Logo, ikony
  features/
    desks/          # plan piętra (DeskMap), filtry, panel szczegółów
    reservations/   # strona "Moje rezerwacje"
  data/mock.ts  # dane testowe (do wymiany na API)
  lib/          # funkcje pomocnicze (daty)
  types/        # typy TypeScript
```

## Do zrobienia

- Podpięcie API (TanStack Query) zamiast `src/data/mock.ts`
- Logowanie i routing (React Router)
- Panel admina, stany ładowania/błędu
- ESLint, testy (Vitest)
