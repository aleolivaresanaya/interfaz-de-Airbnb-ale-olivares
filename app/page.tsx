"use client";

import { useEffect, useMemo, useState } from "react";
import Categories from "@/components/Categories";
import Navbar from "@/components/Navbar";
import PropertyGrid from "@/components/PropertyGrid";
import SearchBar, { SearchValues } from "@/components/SearchBar";
import { properties } from "@/app/data/properties";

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
  const emptySearch: SearchValues = {
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  };
  const [searchDraft, setSearchDraft] = useState<SearchValues>(emptySearch);
  const [appliedSearch, setAppliedSearch] = useState<SearchValues>({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    const destination = appliedSearch.destination.trim().toLowerCase();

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
  }, [appliedSearch.destination, selectedCategory]);

  const clearSearch = () => {
    setSearchDraft(emptySearch);
    setAppliedSearch(emptySearch);
    setSelectedCategory("Todos");
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main>
        <SearchBar
          value={searchDraft}
          onChange={setSearchDraft}
          onSearch={() => setAppliedSearch({ ...searchDraft })}
          onClear={clearSearch}
        />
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
