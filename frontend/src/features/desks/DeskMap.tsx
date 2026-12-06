import type { DeskStatus, DeskWithStatus } from '../../types';
import { DESK_H, DESK_W, STATUS_LABELS } from '../../data/mock';

interface DeskMapProps {
  desks: DeskWithStatus[];
  selectedId: number | null;
  /** gdy true, zajęte biurka są wyszarzone/ukryte */
  onlyFree: boolean;
  onSelect: (id: number) => void;
}

interface DeskColors {
  fill: string;
  stroke: string;
  text: string;
}

const COLORS: Record<DeskStatus | 'selected', DeskColors> = {
  free: { fill: '#eef3e6', stroke: '#7a9a56', text: '#476230' },
  // Zajęte: kreskowanie + czerwonawa ramka (wyraźnie różne od wolnych)
  occupied: { fill: 'url(#hatch-occupied)', stroke: '#b04a3d', text: '#8f3a2f' },
  mine: { fill: '#476230', stroke: '#27341d', text: '#ffffff' },
  selected: { fill: '#d98a5a', stroke: '#c4753f', text: '#ffffff' },
};

const LABEL_STYLE = { fill: '#9a9a8a', fontSize: 8, letterSpacing: 1.5 } as const;

export default function DeskMap({ desks, selectedId, onlyFree, onSelect }: DeskMapProps) {
  return (
    <svg
      viewBox="0 0 600 412"
      className="h-auto w-full"
      role="group"
      aria-label="Plan piętra z biurkami"
    >
      <defs>
        <pattern
          id="hatch-occupied"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="6" height="6" fill="#f6dcd6" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#d0776b" strokeWidth="2" />
        </pattern>
      </defs>

      {/* Pomieszczenie */}
      <rect x="10" y="10" width="580" height="392" rx="6" fill="#faf8f3" stroke="#d6d2c4" strokeWidth="4" />
      <rect x="18" y="18" width="564" height="24" rx="3" fill="#eeeade" />
      <text x="300" y="34" textAnchor="middle" {...LABEL_STYLE}>
        OKNA · ŚWIATŁO DZIENNE
      </text>

      {/* Podłoże pod biurkami */}
      <rect x="28" y="52" width="500" height="106" rx="8" fill="#f4f1e8" />
      <rect x="28" y="202" width="500" height="106" rx="8" fill="#f4f1e8" />

      <text x="40" y="184" {...LABEL_STYLE}>
        STREFA CICHEJ PRACY
      </text>
      <text x="380" y="184" {...LABEL_STYLE}>
        OPEN SPACE
      </text>

      {/* Chill zone */}
      <rect x="538" y="60" width="44" height="240" rx="6" fill="#f1eee4" stroke="#e1ddcf" />
      <text
        transform="translate(560 180) rotate(90)"
        textAnchor="middle"
        {...LABEL_STYLE}
      >
        CHILL ZONE
      </text>

      {/* Kuchnia i sala spotkań */}
      <rect x="18" y="322" width="180" height="70" rx="4" fill="#fff" stroke="#e1ddcf" />
      <rect x="30" y="336" width="64" height="24" rx="4" fill="#ebe6d8" />
      <text x="150" y="361" textAnchor="middle" {...LABEL_STYLE}>
        KUCHNIA
      </text>

      <rect x="210" y="322" width="170" height="70" rx="4" fill="#fff" stroke="#e1ddcf" />
      <rect x="250" y="336" width="90" height="26" rx="13" fill="#ebe6d8" />
      <text x="295" y="380" textAnchor="middle" {...LABEL_STYLE}>
        SALA SPOTKAŃ
      </text>

      <text x="460" y="396" textAnchor="middle" {...LABEL_STYLE}>
        WEJŚCIE ↑
      </text>

      {/* Biurka */}
      {desks.map((desk) => {
        const selected = desk.id === selectedId;
        const interactive = desk.status !== 'occupied';
        // Twoja rezerwacja ma pierwszeństwo przed zaznaczeniem (zaznaczenie widać jako obwódkę).
        const colors =
          desk.status === 'mine' ? COLORS.mine : selected ? COLORS.selected : COLORS[desk.status];
        const hidden = onlyFree && desk.status === 'occupied';
        const statusText =
          desk.status === 'mine' ? STATUS_LABELS.mine : selected ? 'wybrane' : STATUS_LABELS[desk.status];

        return (
          <g
            key={desk.id}
            className={`desk ${interactive ? 'desk-interactive' : 'desk-disabled'}`}
            role="button"
            tabIndex={interactive ? 0 : -1}
            aria-label={`Biurko ${desk.label}, ${statusText}`}
            aria-pressed={interactive ? selected : undefined}
            aria-disabled={!interactive}
            opacity={hidden ? 0.15 : 1}
            onClick={() => {
              if (interactive) onSelect(desk.id);
            }}
            onKeyDown={(e) => {
              if (interactive && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelect(desk.id);
              }
            }}
          >
            <title>{`Biurko ${desk.label} – ${statusText}`}</title>
            {selected && (
              <rect
                x={desk.x - 3}
                y={desk.y - 3}
                width={DESK_W + 6}
                height={DESK_H + 6}
                rx={8}
                fill="none"
                stroke="#d98a5a"
                strokeWidth={1.5}
              />
            )}
            <rect
              className="desk-body"
              x={desk.x}
              y={desk.y}
              width={DESK_W}
              height={DESK_H}
              rx={5}
              fill={colors.fill}
              stroke={colors.stroke}
              strokeWidth={1.5}
            />
            <line
              x1={desk.x + 8}
              x2={desk.x + DESK_W - 8}
              y1={desk.y + 6}
              y2={desk.y + 6}
              stroke={colors.stroke}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <text
              x={desk.x + DESK_W / 2}
              y={desk.y + DESK_H / 2 + 6}
              textAnchor="middle"
              fontSize={10}
              fontWeight={600}
              fill={colors.text}
              stroke={desk.status === 'occupied' ? '#ffffff' : 'none'}
              strokeWidth={desk.status === 'occupied' ? 2.5 : 0}
              style={{ paintOrder: 'stroke' }}
            >
              {desk.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
