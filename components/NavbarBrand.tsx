import Link from "next/link";

const NavbarBrand = () => (
  <Link href="/" aria-label="Ir al inicio" className="flex items-center gap-2 text-[#ff385c]">
    <svg viewBox="0 0 32 32" fill="currentColor" className="h-8 w-8">
      <path d="M16 3c-4.1 0-7.1 5.6-9.2 10.1C4.6 17.8 4 21 6.1 23.4c1.7 1.9 4.4 2.1 6.4.5l3.5-2.8 3.5 2.8c2 1.6 4.7 1.4 6.4-.5C28 21 27.4 17.8 25.2 13.1 23.1 8.6 20.1 3 16 3Z" />
      <circle cx="16" cy="13.5" r="2.8" fill="white" />
    </svg>
    <span className="hidden text-xl font-bold sm:block">estancias</span>
  </Link>
);

export default NavbarBrand;
