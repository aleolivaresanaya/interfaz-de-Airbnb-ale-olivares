interface PropertyHeaderProps {
  title: string;
  rating: number;
  location: string;
  demoDetails: boolean;
}

const PropertyHeader = ({
  title,
  rating,
  location,
  demoDetails,
}: PropertyHeaderProps) => (
  <header>
    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
      <span className="font-semibold">★ {rating.toFixed(2)}</span>
      <span className="text-neutral-400" aria-hidden="true">·</span>
      <span>{demoDetails ? "0 reseñas demostrativas" : "Reseñas"} </span>
      <span className="text-neutral-400" aria-hidden="true">·</span>
      <span className="underline underline-offset-2">{location}</span>
    </div>
  </header>
);

export default PropertyHeader;
