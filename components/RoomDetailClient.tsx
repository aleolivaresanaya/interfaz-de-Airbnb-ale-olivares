"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import PhotoGallery from "@/components/PhotoGallery";
import PropertyHeader from "@/components/PropertyHeader";
import HostInfo from "@/components/HostInfo";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import BookingCard from "@/components/BookingCard";
import { properties } from "@/app/data/properties";

const RoomDetailClient = ({ id }: { id: string }) => {
  const [isLoading, setIsLoading] = useState(true);
  const property = properties.find((item) => item.id === Number(id));

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 800);
    return () => window.clearTimeout(timer);
  }, [id]);

  if (!property) {
    return <main className="mx-auto max-w-xl px-4 py-16 text-center"><h1 className="text-2xl font-bold">Alojamiento no encontrado</h1><Link href="/catalog" className="mt-6 inline-flex rounded-xl bg-[#ff385c] px-5 py-3 font-bold text-white">Volver al catálogo</Link></main>;
  }
  if (isLoading) {
    return <div className="min-h-screen bg-white"><Navbar /><main className="mx-auto max-w-[1120px] px-4 py-16" aria-busy="true"><p className="text-center font-semibold text-neutral-600" role="status">Cargando alojamiento…</p></main></div>;
  }
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6 lg:px-10">
        <Link href="/catalog" className="mb-5 inline-flex text-sm font-semibold hover:text-[#ff385c]">← Volver al catálogo</Link>
        <PropertyHeader title={property.title} rating={property.rating} location={property.location} demoDetails={property.demoDetails} />
        <PhotoGallery title={property.title} images={property.gallery} />
        <div className="mt-9 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section>
            <h2 className="text-xl font-bold">Alojamiento completo</h2>
            <p className="mt-4 leading-7 text-neutral-700">{property.description}</p>
            <HostInfo host={property.host} demoDetails={property.demoDetails} />
            <div className="mt-6 grid grid-cols-3 divide-x rounded-2xl border py-4 text-center">
              <p>Huéspedes<br /><b>{property.maxGuests}</b></p><p>Habitaciones<br /><b>{property.bedrooms}</b></p><p>Camas<br /><b>{property.beds}</b></p>
            </div>
            <AmenitiesGrid amenities={property.amenities} />
          </section>
          <BookingCard price={property.price} dates={property.dates} maxGuests={property.maxGuests} />
        </div>
      </main>
    </div>
  );
};

export default RoomDetailClient;
