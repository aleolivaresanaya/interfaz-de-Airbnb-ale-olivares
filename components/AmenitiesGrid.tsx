import type { Amenity } from "@/types/property";

const AmenitiesGrid = ({ amenities }: { amenities: Amenity[] }) => (
  <section>
    <h2 className="mt-8 border-t border-neutral-200 pt-8 text-xl font-bold">
      Servicios y amenidades
    </h2>
    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
      {amenities.map((amenity) => (
        <li key={amenity.label} className="flex items-center gap-3 py-2 text-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100" aria-hidden="true">
            {amenity.icon === "info" ? "i" : "✓"}
          </span>
          <span>{amenity.label}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default AmenitiesGrid;
