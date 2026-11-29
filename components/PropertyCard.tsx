"use client";

import Image from "next/image";
import Link from "next/link";
import { useFavorites } from "./FavoritesContext";
import type { Property } from "@/types/property";

export type PropertyCardProps = Pick<
  Property,
  "id" | "location" | "title" | "description" | "dates" | "price" | "rating" | "category" | "image"
>;

const PropertyCard = ({
  id,
  location,
  title,
  description,
  dates,
  price,
  rating,
  image,
}: PropertyCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(id);

  return (
    <article className="group relative min-w-0">
      <Link href={`/rooms/${id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
        <Image
          src={image}
          alt={`${title}, ${location}`}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
        </div>

        <div className="pt-3">
        <div className="flex items-start justify-between gap-3">
          <h2 className="truncate text-sm font-bold">{location}</h2>
          <p className="flex shrink-0 items-center gap-1 text-sm">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="m12 2.7 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.7Z" />
            </svg>
            {rating.toFixed(2)}
          </p>
        </div>
        <p className="mt-0.5 text-sm text-neutral-500">{title}</p>
        <p className="text-sm text-neutral-500">{description}</p>
        <p className="mt-1 text-sm text-neutral-500">{dates}</p>
        <p className="mt-1.5 text-sm">
          <span className="font-bold">${price.toLocaleString("es-MX")} MXN</span>{" "}
          <span>noche</span>
        </p>
        </div>
      </Link>
      <button
        type="button"
        aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        aria-pressed={favorite}
        onClick={() => toggleFavorite(id)}
        className="absolute right-3 top-3 rounded-full bg-white/85 p-2 shadow-sm backdrop-blur-sm transition hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          stroke="white"
          strokeWidth="1.8"
          className={`h-5 w-5 ${favorite ? "fill-[#ff385c]" : "fill-black/55"}`}
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z" />
        </svg>
      </button>
    </article>
  );
};

export default PropertyCard;
