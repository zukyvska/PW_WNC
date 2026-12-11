import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { HelpIcon } from './icons';

interface HelpTipProps {
  /** napis obok ikonki */
  label?: string;
  /** komunikat pokazywany po kliknięciu */
  children: ReactNode;
}

/** Wiersz „? Pomoc i wsparcie”: po kliknięciu pokazuje komunikat nad sobą. Esc lub kliknięcie obok zamyka. */
export default function HelpTip({ label = 'Pomoc i wsparcie', children }: HelpTipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted transition hover:bg-cream-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-700"
      >
        <HelpIcon className="h-5 w-5" />
        {label}
      </button>
      {open && (
        <div
          id={id}
          role="tooltip"
          className="absolute bottom-full left-0 z-20 mb-2 w-60 rounded-xl border border-cream-200 bg-white p-3 text-xs leading-relaxed text-moss-900 shadow-lg"
        >
          {children}
        </div>
      )}
    </div>
  );
}