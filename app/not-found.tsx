import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 text-center">
      <div>
        <p className="text-6xl font-bold text-[#ff385c]">404</p>
        <h1 className="mt-4 text-2xl font-bold">Alojamiento no encontrado</h1>
        <p className="mt-2 text-neutral-500">
          El identificador solicitado no existe en el catálogo actual.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-[#ff385c] px-5 py-3 font-bold text-white transition hover:bg-[#e61e50]"
        >
          Volver al catálogo
        </Link>
      </div>
    </main>
  );
}
