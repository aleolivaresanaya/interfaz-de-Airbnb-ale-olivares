interface Category {
  name: string;
  icon: string;
}

interface CategoriesProps {
  categories: Category[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const CategoryIcon = ({ icon }: { icon: string }) => {
  const common = "h-6 w-6";

  if (icon === "grid") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    );
  }

  if (icon === "beach") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <path d="M3 17c3-2 6-2 9 0s6 2 9 0M5 20c2-1 4-1 6 0m3 0c2-1 4-1 6 0M8 15l8-10M12 11l4-2" />
      </svg>
    );
  }

  if (icon === "pool") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <path d="M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0M7 14V8m0 0a3 3 0 1 1 6 0v6" />
      </svg>
    );
  }

  if (icon === "house" || icon === "cabin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <path d="M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6" />
      </svg>
    );
  }

  if (icon === "lake") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <path d="M3 18c3-2 6-2 9 0s6 2 9 0M12 5v12M7 10l5-5 5 5" />
      </svg>
    );
  }

  if (icon === "city") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <path d="M3 21V9l6-3v15m0-12 6-3v15m0-9 6-3v12M6 12v2m6-5v2m6-5v2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
      <circle cx="12" cy="12" r="8" /><path d="m8 15 4-8 4 8m-6-3h4" />
    </svg>
  );
};

const Categories = ({ categories, selectedCategory, onSelect }: CategoriesProps) => {
  return (
    <nav
      aria-label="Categorías de alojamientos"
      className="hide-scrollbar mx-auto flex max-w-[1500px] gap-7 overflow-x-auto px-4 py-4 sm:px-6 lg:px-10"
    >
      {categories.map((category) => {
        const selected = selectedCategory === category.name;
        return (
          <button
            key={category.name}
            type="button"
            onClick={() => onSelect(category.name)}
            className={`flex min-w-[64px] flex-col items-center gap-1.5 border-b-2 pb-3 text-xs transition ${
              selected
                ? "border-neutral-900 text-neutral-900"
                : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-800"
            }`}
          >
            <CategoryIcon icon={category.icon} />
            <span className="whitespace-nowrap font-semibold">{category.name}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Categories;
