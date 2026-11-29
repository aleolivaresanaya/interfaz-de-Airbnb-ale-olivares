"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import { useFavorites } from "@/components/FavoritesContext";
import { properties } from "@/app/data/properties";

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favoriteProperties = properties.filter((property) =>
    favoriteIds.includes(property.id),
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-10">
        <h1 className="text-2xl font-bold sm:text-3xl">Mis favoritos</h1>

        {favoriteProperties.length === 0 ? (
          <section className="mt-8 rounded-2xl border border-neutral-200 px-5 py-16 text-center">
            <h2 className="text-xl font-bold">Aún no tienes favoritos</h2>
            <p className="mt-2 text-neutral-500">
              Guarda alojamientos para encontrarlos aquí.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-xl bg-[#ff385c] px-5 py-3 font-bold text-white transition hover:bg-[#e61e50]"
            >
              Volver al catálogo
            </Link>
          </section>
        ) : (
          <section
            className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            aria-label="Alojamientos favoritos"
          >
            {favoriteProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
