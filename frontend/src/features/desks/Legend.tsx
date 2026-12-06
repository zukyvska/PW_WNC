import type { CSSProperties } from 'react';

interface LegendItem {
  label: string;
  style: CSSProperties;
}

// Zajęte biurka mają kreskowanie i czerwonawy kolor – widać je wyraźnie także bez rozróżniania barw.
const ITEMS: LegendItem[] = [
  { label: 'Wolne', style: { background: '#eef3e6', border: '1.5px solid #7a9a56' } },
  {
    label: 'Zajęte',
    style: {
      backgroundImage: 'repeating-linear-gradient(45deg, #f6dcd6 0 3px, #d0776b 3px 5px)',
      border: '1.5px solid #b04a3d',
    },
  },
  { label: 'Wybrane', style: { background: '#d98a5a', border: '1.5px solid #c4753f' } },
  { label: 'Twoja rezerwacja', style: { background: '#476230', border: '1.5px solid #27341d' } },
];

export default function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted" aria-label="Legenda planu">
      {ITEMS.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span className="inline-block h-3.5 w-3.5 rounded" style={item.style} aria-hidden="true" />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
