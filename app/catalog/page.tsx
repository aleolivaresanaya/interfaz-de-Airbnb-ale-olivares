"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/app/data/properties";

type SortOrder = "asc" | "desc";

export default function CatalogPage() {
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const sortedProperties = useMemo(
    () =>
      [...properties].sort((firstProperty, secondProperty) =>
        sortOrder === "asc"
          ? firstProperty.price - secondProperty.price
          : secondProperty.price - firstProperty.price,
      ),
    [sortOrder],
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-bold sm:text-2xl">
            {sortedProperties.length} alojamientos
          </h1>

          <label className="flex items-center justify-between gap-3 text-sm sm:justify-start">
            <span className="font-semibold">Ordenar por precio</span>
            <select
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as SortOrder)
              }
              className="rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:border-neutral-900"
              aria-label="Ordenar alojamientos por precio"
            >
              <option value="asc">Ascendente</option>
              <option value="desc">Descendente</option>
            </select>
          </label>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
          <section
            className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2"
            aria-label="Resultados del catálogo"
          >
            {sortedProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </section>

          <aside
            className="flex h-72 items-center justify-center rounded-2xl bg-neutral-200 text-neutral-500 md:h-[calc(100vh-150px)] md:min-h-[480px] md:sticky md:top-24"
            aria-label="Mapa demostrativo"
          >
            Mapa
          </aside>
        </div>
      </main>
    </div>
  );
}
