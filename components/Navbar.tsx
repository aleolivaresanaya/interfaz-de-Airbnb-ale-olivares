"use client";

import { useState } from "react";

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-neutral-500">
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0H5Z" />
  </svg>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a href="/" aria-label="Ir al inicio" className="flex items-center gap-2 text-[#ff385c]">
          <svg viewBox="0 0 32 32" fill="currentColor" className="h-8 w-8">
            <path d="M16 3c-4.1 0-7.1 5.6-9.2 10.1C4.6 17.8 4 21 6.1 23.4c1.7 1.9 4.4 2.1 6.4.5l3.5-2.8 3.5 2.8c2 1.6 4.7 1.4 6.4-.5C28 21 27.4 17.8 25.2 13.1 23.1 8.6 20.1 3 16 3Zm0 3.2c2.4 0 5.1 4.4 6.9 8.5 1.7 3.9 1.9 6.1.7 7.4-.8.9-2.1 1-3.1.2L16 18.7l-4.5 3.6c-1 .8-2.3.7-3.1-.2-1.2-1.3-1-3.5.7-7.4C10.9 10.6 13.6 6.2 16 6.2Z" />
            <circle cx="16" cy="13.5" r="2.8" fill="white" />
          </svg>
          <span className="hidden text-xl font-bold sm:block">estancias</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          <button className="border-b-2 border-neutral-900 pb-1 text-sm font-semibold">Alojamientos</button>
          <button className="pb-1 text-sm font-medium text-neutral-600 hover:text-neutral-900">Experiencias</button>
          <button className="pb-1 text-sm font-medium text-neutral-600 hover:text-neutral-900">Servicios</button>
        </nav>

        <div className="relative flex items-center gap-2">
          <button className="hidden rounded-full px-4 py-3 text-sm font-semibold hover:bg-neutral-100 lg:block">
            Pon tu espacio en Estancias
          </button>
          <button
            type="button"
            aria-label="Abrir menú de usuario"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-full border border-neutral-300 p-1.5 pl-3 shadow-sm transition hover:shadow-md"
          >
            <MenuIcon />
            <UserIcon />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 w-56 rounded-xl border border-neutral-200 bg-white py-2 shadow-xl">
              <button className="block w-full px-4 py-2.5 text-left text-sm font-semibold hover:bg-neutral-50">Regístrate</button>
              <button className="block w-full px-4 py-2.5 text-left text-sm hover:bg-neutral-50">Iniciar sesión</button>
              <div className="my-2 border-t border-neutral-200" />
              <button className="block w-full px-4 py-2.5 text-left text-sm hover:bg-neutral-50">Pon tu espacio</button>
              <button className="block w-full px-4 py-2.5 text-left text-sm hover:bg-neutral-50">Centro de ayuda</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
