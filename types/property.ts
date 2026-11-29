export interface Host {
  name: string;
  yearsHosting: number;
  avatarUrl?: string;
}

export interface Amenity {
  icon: "info" | "clock";
  label: string;
}

export interface Property {
  id: number;
  location: string;
  title: string;
  description: string;
  dates: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  gallery: string[];
  guests: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  amenities: Amenity[];
  host: Host;
  demoDetails: boolean;
}
