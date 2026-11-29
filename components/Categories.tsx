interface Category {
  name: string;
  icon: string;
}

interface CategoriesProps {
  categories: Category[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}
import CategoryIcon from "./CategoryIcon";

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
