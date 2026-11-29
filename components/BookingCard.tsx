"use client";

import { useState } from "react";

interface BookingCardProps {
  price: number;
  dates: string;
  maxGuests: number;
}

const BookingCard = ({ price, dates, maxGuests }: BookingCardProps) => {
  const [guests, setGuests] = useState(1);
  const changeGuests = (amount: number) =>
    setGuests((current) => Math.max(1, Math.min(maxGuests, current + amount)));

  return (
    <aside className="h-fit rounded-2xl border border-neutral-200 p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] lg:sticky lg:top-24">
      <p className="text-lg">
        <span className="font-bold">${price.toLocaleString("es-MX")} MXN</span> noche
      </p>
      <p className="mt-2 text-sm text-neutral-500">Fechas: {dates}</p>
      <div className="mt-5 flex items-center justify-between rounded-xl border border-neutral-300 px-3 py-3">
        <div>
          <p className="text-[10px] font-bold uppercase">Huéspedes</p>
          <p className="text-sm">{guests} huésped{guests === 1 ? "" : "es"}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Disminuir huéspedes" disabled={guests <= 1} onClick={() => changeGuests(-1)} className="flex h-8 w-8 items-center justify-center rounded-full border disabled:opacity-40">−</button>
          <button type="button" aria-label="Aumentar huéspedes" disabled={guests >= maxGuests} onClick={() => changeGuests(1)} className="flex h-8 w-8 items-center justify-center rounded-full border disabled:opacity-40">+</button>
        </div>
      </div>
      <button type="button" onClick={() => window.alert("Reserva demostrativa. No se procesaron pagos.")} className="mt-4 w-full rounded-xl bg-[#ff385c] px-5 py-3 font-bold text-white hover:bg-[#e61e50]">
        Solicitar reserva demostrativa
      </button>
      <p className="mt-3 text-center text-xs text-neutral-500">Sin pagos ni confirmaciones reales</p>
    </aside>
  );
};

export default BookingCard;
