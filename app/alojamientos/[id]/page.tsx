import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ReservationButton from "@/components/ReservationButton";
import { properties } from "@/app/data/properties";

export function generateStaticParams() {
  return properties.map((property) => ({ id: String(property.id) }));
}

export default async function PropertyDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    notFound();
  }

  const galleryImages = property.gallery.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        <Link
          href="/catalog"
          className="mb-5 inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-semibold hover:text-[#ff385c]"
        >
          <span aria-hidden="true">←</span>
          Volver al catálogo
        </Link>

        <header>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{property.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
            <span className="flex items-center gap-1 font-semibold">
              <span aria-hidden="true">★</span>
              {property.rating.toFixed(2)}
            </span>
            <span aria-hidden="true" className="text-neutral-400">·</span>
            <span className="underline underline-offset-2">{property.location}</span>
          </div>
        </header>

        <section
          className="mt-6 grid h-[280px] grid-cols-2 gap-2 overflow-hidden rounded-2xl sm:h-[420px] sm:grid-cols-4"
          aria-label="Galería de fotografías"
        >
          {galleryImages.map((image, index) => (
            <div
              key={`${property.id}-${index}`}
              className={`relative overflow-hidden bg-neutral-100 ${
                index === 0
                  ? "col-span-2 row-span-2 sm:col-span-2"
                  : "hidden sm:block"
              }`}
            >
              <Image
                src={image}
                alt={`${property.title}, fotografía demostrativa ${index + 1}`}
                fill
                sizes={index === 0 ? "(max-width: 768px) 100vw, 700px" : "(max-width: 768px) 50vw, 350px"}
                className="object-cover transition duration-300 hover:scale-[1.02]"
              />
            </div>
          ))}
        </section>
        <p className="mt-2 text-xs text-neutral-500">
          Galería demostrativa con imágenes ya configuradas.
        </p>

        <div className="mt-9 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="min-w-0">
            <h2 className="text-xl font-bold">Alojamiento completo</h2>
            <p className="mt-1 text-sm text-neutral-600">{property.location}</p>
            <p className="mt-4 leading-7 text-neutral-700">{property.description}</p>

            {property.demoDetails && (
              <p className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
                Información demostrativa: huéspedes, habitaciones, camas y servicios deben confirmarse.
              </p>
            )}

            <div className="mt-6 border-t border-neutral-200 pt-6">
              <p className="text-sm text-neutral-500">Anfitrión</p>
              <p className="mt-1 font-bold">{property.host.name}</p>
              {property.demoDetails ? (
                <p className="mt-1 text-sm text-neutral-500">
                  Años como anfitrión: demostrativos
                </p>
              ) : (
                <p className="mt-1 text-sm text-neutral-500">
                  {property.host.yearsHosting} años como anfitrión
                </p>
              )}
            </div>

            <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl border border-neutral-200 py-4">
              <div className="px-3 text-center">
                <p className="text-xs text-neutral-500">Huéspedes</p>
                  <p className="mt-1 text-sm font-bold">{property.maxGuests}</p>
              </div>
              <div className="px-3 text-center">
                <p className="text-xs text-neutral-500">Habitaciones</p>
                <p className="mt-1 text-sm font-bold">{property.bedrooms}</p>
              </div>
              <div className="px-3 text-center">
                <p className="text-xs text-neutral-500">Camas</p>
                <p className="mt-1 text-sm font-bold">{property.beds}</p>
              </div>
            </div>

            <h2 className="mt-8 border-t border-neutral-200 pt-8 text-xl font-bold">Servicios y amenidades</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li key={amenity.label} className="flex items-center gap-3 rounded-xl px-1 py-2 text-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100" aria-hidden="true">
                    {amenity.icon === "info" ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 11v5m0-8h.01" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    )}
                  </span>
                  <span>{amenity.label}</span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="h-fit rounded-2xl border border-neutral-200 p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] lg:sticky lg:top-24">
            <p className="text-lg">
              <span className="font-bold">${property.price.toLocaleString("es-MX")} MXN</span>{" "}
              noche
            </p>
            <p className="mt-2 text-sm text-neutral-500">Fechas de catálogo: {property.dates}</p>
            <ReservationButton />
            <p className="mt-3 text-center text-xs text-neutral-500">
              Sin pagos ni confirmaciones reales
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
