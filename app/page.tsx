"use client";

import { useEffect, useMemo, useState } from "react";
import Categories from "@/components/Categories";
import Navbar from "@/components/Navbar";
import PropertyGrid, { Property } from "@/components/PropertyGrid";
import SearchBar, { SearchValues } from "@/components/SearchBar";

const properties: Property[] = [
  {
    id: 1,
    location: "Valle de Bravo, México",
    title: "Cabaña junto al lago",
    description: "A 12 minutos del centro",
    dates: "4–9 de diciembre",
    price: 2450,
    rating: 4.96,
    category: "Lagos",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    location: "Tulum, México",
    title: "Villa minimalista frente al mar",
    description: "Con acceso privado a la playa",
    dates: "10–15 de diciembre",
    price: 3800,
    rating: 4.91,
    category: "Playas",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    location: "Creel, Chihuahua",
    title: "Cabaña entre las montañas",
    description: "Jardín privado y chimenea",
    dates: "2–7 de enero",
    price: 1950,
    rating: 4.98,
    category: "Cabañas",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    location: "Comala, Colima",
    title: "Casa tradicional mexicana",
    description: "Patio, cocina completa y terraza",
    dates: "18–23 de enero",
    price: 2200,
    rating: 4.88,
    category: "Casas",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 5,
    location: "San Miguel de Allende",
    title: "Casa de huéspedes en el centro",
    description: "Arquitectura colonial renovada",
    dates: "5–10 de febrero",
    price: 2750,
    rating: 4.94,
    category: "Centro",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    location: "San José del Cabo",
    title: "Suite con alberca infinita",
    description: "Vista panorámica al océano",
    dates: "12–17 de febrero",
    price: 4200,
    rating: 4.97,
    category: "Piscinas",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 7,
    location: "Cuernavaca, Morelos",
    title: "Retiro moderno rodeado de árboles",
    description: "Alberca y terraza amplia",
    dates: "20–25 de febrero",
    price: 3100,
    rating: 4.89,
    category: "Diseño",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 8,
    location: "Mazunte, Oaxaca",
    title: "Cabaña tropical frente al mar",
    description: "A pocos pasos de la playa",
    dates: "1–6 de marzo",
    price: 1850,
    rating: 4.86,
    category: "Playas",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
  },
];

const categories = [
  { name: "Todos", icon: "grid" },
  { name: "Playas", icon: "beach" },
  { name: "Cabañas", icon: "cabin" },
  { name: "Piscinas", icon: "pool" },
  { name: "Lagos", icon: "lake" },
  { name: "Casas", icon: "house" },
  { name: "Diseño", icon: "design" },
  { name: "Centro", icon: "city" },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [search, setSearch] = useState<SearchValues>({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    const destination = search.destination.trim().toLowerCase();

    return properties.filter((property) => {
      const matchesCategory =
        selectedCategory === "Todos" || property.category === selectedCategory;
      const matchesDestination =
        !destination ||
        property.location.toLowerCase().includes(destination) ||
        property.title.toLowerCase().includes(destination) ||
        property.category.toLowerCase().includes(destination);

      return matchesCategory && matchesDestination;
    });
  }, [search.destination, selectedCategory]);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main>
        <SearchBar value={search} onChange={setSearch} />
        <Categories
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
        <PropertyGrid properties={filteredProperties} isLoading={isLoading} />
      </main>
    </div>
  );
}
