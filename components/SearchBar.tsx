"use client";

import { useState } from "react";
import GuestCounter from "./GuestCounter";

export interface SearchValues {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface SearchBarProps {
  value: SearchValues;
  onChange: (value: SearchValues) => void;
  onSearch: () => void;
  onClear: () => void;
}

const SearchBar = ({ value, onChange, onSearch, onClear }: SearchBarProps) => {
  const [dateError, setDateError] = useState("");
  const update = (field: keyof SearchValues, next: string | number) =>
    onChange({ ...value, [field]: next });
  const clear = () => {
    setDateError("");
    onClear();
  };

  return (
    <section className="border-b border-neutral-100 px-4 py-5 sm:px-6 lg:px-10">
      <form onSubmit={(event) => { event.preventDefault(); if (value.checkIn && value.checkOut && value.checkOut <= value.checkIn) { setDateError("La salida debe ser posterior a la llegada."); return; } setDateError(""); onSearch(); }} className="mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-neutral-300 shadow-md sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_auto_auto]">
        <label className="border-b px-5 py-3 sm:border-r lg:border-b-0"><span className="block text-xs font-bold">Destino</span><input type="search" value={value.destination} onChange={(event) => update("destination", event.target.value)} placeholder="¿A dónde?" className="w-full bg-transparent text-sm outline-none" /></label>
        <label className="border-b px-5 py-3 lg:border-r"><span className="block text-xs font-bold">Llegada</span><input type="date" value={value.checkIn} max={value.checkOut || undefined} onChange={(event) => update("checkIn", event.target.value)} className="w-full bg-transparent text-sm outline-none" /></label>
        <label className="border-b px-5 py-3 sm:border-r lg:border-b-0"><span className="block text-xs font-bold">Salida</span><input type="date" value={value.checkOut} min={value.checkIn || undefined} onChange={(event) => update("checkOut", event.target.value)} className="w-full bg-transparent text-sm outline-none" /></label>
        <label className="px-5 py-3"><span className="block text-xs font-bold">Quién</span><GuestCounter guests={value.guests} onChange={(guests) => update("guests", guests)} /></label>
        <button type="button" onClick={clear} className="m-2 h-12 rounded-xl px-3 text-sm font-semibold hover:bg-neutral-100">Limpiar</button>
        <button type="submit" aria-label="Buscar alojamientos" className="m-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#ff385c] px-5 text-sm font-bold text-white hover:bg-[#e61e50]">Buscar</button>
      </form>
      {dateError && <p className="mx-auto mt-2 max-w-4xl text-sm font-medium text-red-600" role="alert">{dateError}</p>}
    </section>
  );
};

export default SearchBar;
