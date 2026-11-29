interface GuestCounterProps {
  guests: number;
  onChange: (guests: number) => void;
}

const GuestCounter = ({ guests, onChange }: GuestCounterProps) => (
  <div className="mt-0.5 flex items-center justify-between gap-2">
    <button type="button" aria-label="Disminuir huéspedes" disabled={guests <= 1} onClick={() => onChange(Math.max(1, guests - 1))} className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 disabled:opacity-40">
      −
    </button>
    <span className="min-w-5 text-center text-sm text-neutral-600" aria-live="polite">{guests}</span>
    <button type="button" aria-label="Aumentar huéspedes" disabled={guests >= 16} onClick={() => onChange(Math.min(16, guests + 1))} className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 disabled:opacity-40">
      +
    </button>
  </div>
);

export default GuestCounter;
