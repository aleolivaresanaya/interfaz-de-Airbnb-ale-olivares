import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-2xl font-bold sm:text-3xl">Centro de ayuda</h1>
        <p className="mt-3 text-neutral-600">
          Esta sección explica las funciones disponibles en la demostración de Estancias.
        </p>

        <div className="mt-8 grid gap-4">
          <section className="rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-bold">Buscar alojamientos</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Usa el destino, las fechas y el número de huéspedes. Los resultados son locales y demostrativos.
            </p>
          </section>
          <section className="rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-bold">Guardar favoritos</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Pulsa el corazón de una propiedad para guardarla en este navegador.
            </p>
          </section>
          <section className="rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-bold">Inicio de sesión y registro</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Los formularios son únicamente una interfaz de demostración y no crean cuentas ni autenticaciones reales.
            </p>
          </section>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold transition hover:bg-neutral-100"
        >
          Volver al catálogo
        </Link>
      </main>
    </div>
  );
}
