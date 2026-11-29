import PropertyCard, { PropertyCardProps } from "./PropertyCard";

export type Property = PropertyCardProps;

interface PropertyGridProps {
  properties: Property[];
  isLoading: boolean;
}

const PropertyGrid = ({ properties, isLoading }: PropertyGridProps) => {
  if (isLoading) {
    return (
      <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-10" aria-busy="true" aria-label="Cargando alojamientos">
        <p className="mb-5 text-sm font-semibold text-neutral-600" role="status">
          Cargando alojamientos…
        </p>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-[4/3] rounded-xl bg-neutral-200" />
              <div className="mt-3 h-4 w-3/4 rounded bg-neutral-200" />
              <div className="mt-2 h-4 w-1/2 rounded bg-neutral-100" />
              <div className="mt-2 h-4 w-2/3 rounded bg-neutral-100" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (properties.length === 0) {
    return (
      <section className="mx-auto max-w-[1500px] px-4 py-16 text-center sm:px-6 lg:px-10">
        <h1 className="text-xl font-bold">No encontramos alojamientos</h1>
        <p className="mt-2 text-neutral-500">Prueba con otro destino o categoría.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {properties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </section>
  );
};

export default PropertyGrid;
