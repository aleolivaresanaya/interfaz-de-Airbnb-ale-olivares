"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from "react";

const KEY = "estancias-favorites";
const EMPTY: number[] = [];
interface Value { favoriteIds: number[]; isFavorite: (id: number) => boolean; toggleFavorite: (id: number) => void }
const Context = createContext<Value | null>(null);

const readFavorites = () => {
  if (typeof window === "undefined") return EMPTY;
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value)
      ? value.filter((id): id is number => typeof id === "number")
      : EMPTY;
  } catch {
    return EMPTY;
  }
};

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("estancias-favorites-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("estancias-favorites-change", callback);
  };
};

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const favoriteIds = useSyncExternalStore(subscribe, readFavorites, () => EMPTY);
  const isFavorite = useCallback((id: number) => favoriteIds.includes(id), [favoriteIds]);
  const toggleFavorite = useCallback((id: number) => {
    const current = readFavorites();
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("estancias-favorites-change"));
  }, []);
  return <Context.Provider value={{ favoriteIds, isFavorite, toggleFavorite }}>{children}</Context.Provider>;
};

export const useFavorites = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useFavorites debe usarse dentro de FavoritesProvider");
  return context;
};
