"use client";

export interface SearchValues {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface SearchBarProps {
  value: SearchValues;
  onChange: (value: SearchValues) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  const update = (field: keyof SearchValues, nextValue: string | number) => {
    onChange({ ...value, [field]: nextValue });
  };

  return (
    <section className="border-b border-neutral-100 bg-white px-4 py-5 sm:px-6 lg:px-10">
      <form
        onSubmit={(event) => event.preventDefault()}
        className="mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-neutral-300 shadow-md sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_auto]"
      >
        <label className="border-b border-neutral-200 px-5 py-3 sm:border-r lg:border-b-0">
          <span className="block text-xs font-bold">Destino</span>
          <input
            type="search"
            value={value.destination}
            onChange={(event) => update("destination", event.target.value)}
            placeholder="¿A dónde?"
            className="w-full bg-transparent text-sm text-neutral-600 outline-none placeholder:text-neutral-500"
          />
        </label>
        <label className="border-b border-neutral-200 px-5 py-3 sm:border-b-0 lg:border-r">
          <span className="block text-xs font-bold">Llegada</span>
          <input
            type="date"
            value={value.checkIn}
            onChange={(event) => update("checkIn", event.target.value)}
            className="w-full bg-transparent text-sm text-neutral-600 outline-none"
          />
        </label>
        <label className="border-b border-neutral-200 px-5 py-3 sm:border-r lg:border-b-0">
          <span className="block text-xs font-bold">Salida</span>
          <input
            type="date"
            value={value.checkOut}
            onChange={(event) => update("checkOut", event.target.value)}
            className="w-full bg-transparent text-sm text-neutral-600 outline-none"
          />
        </label>
        <label className="px-5 py-3">
          <span className="block text-xs font-bold">Quién</span>
          <input
            type="number"
            min={1}
            max={16}
            value={value.guests}
            onChange={(event) => update("guests", Math.max(1, Number(event.target.value)))}
            className="w-full bg-transparent text-sm text-neutral-600 outline-none"
          />
        </label>
        <button
          type="submit"
          aria-label="Buscar alojamientos"
          className="m-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#ff385c] px-5 text-sm font-bold text-white transition hover:bg-[#e61e50] sm:col-span-2 lg:col-span-1"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5">
            <circle cx="11" cy="11" r="6" />
            <path d="m16 16 4 4" />
          </svg>
          <span className="lg:hidden">Buscar</span>
        </button>
      </form>
    </section>
  );
};

export default SearchBar;
