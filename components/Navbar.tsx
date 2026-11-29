"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useFavorites } from "./FavoritesContext";
import UserMenuLinks from "./UserMenuLinks";
import NavbarBrand from "./NavbarBrand";
import { MenuIcon, UserIcon } from "./NavbarIcons";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { favoriteIds } = useFavorites();
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <NavbarBrand />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          <Link href="/catalog" className="border-b-2 border-neutral-900 pb-1 text-sm font-semibold">Alojamientos</Link>
          <Link href="/favoritos" className="pb-1 text-sm font-medium text-neutral-600 hover:text-neutral-900">
            Mis favoritos{favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ""}
          </Link>
          <button className="pb-1 text-sm font-medium text-neutral-600 hover:text-neutral-900">Experiencias</button>
          <button className="pb-1 text-sm font-medium text-neutral-600 hover:text-neutral-900">Servicios</button>
        </nav>

        <div ref={menuContainerRef} className="relative flex items-center gap-2">
          <button className="hidden rounded-full px-4 py-3 text-sm font-semibold hover:bg-neutral-100 lg:block">
            Pon tu espacio en Estancias
          </button>
          <button
            type="button"
            aria-label="Abrir menú de usuario"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-full border border-neutral-300 p-1.5 pl-3 shadow-sm transition hover:shadow-md"
          >
            <MenuIcon />
            <UserIcon />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-12 w-56 rounded-xl border border-neutral-200 bg-white py-2 shadow-xl"
            >
              <UserMenuLinks favoriteCount={favoriteIds.length} onNavigate={closeMenu} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
