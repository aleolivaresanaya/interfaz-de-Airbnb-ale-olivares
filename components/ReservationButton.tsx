"use client";

const ReservationButton = () => (
  <button
    type="button"
    onClick={() => window.alert("Reserva demostrativa. No se procesaron pagos ni reservas reales.")}
    className="mt-5 w-full rounded-xl bg-[#ff385c] px-5 py-3 font-bold text-white hover:bg-[#e61e50]"
  >
    Solicitar reserva demostrativa
  </button>
);

export default ReservationButton;
