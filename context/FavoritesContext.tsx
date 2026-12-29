"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

// Nom sous lequel la liste est rangée dans le localStorage.
const STORAGE_KEY = "kasa-favorites";

type FavoritesContextValue = {
  favorites: string[];
  isLoaded: boolean;
  toggleFavorite: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

/** Lit les favoris enregistrés. Renvoie une liste vide s'il n'y en a pas ou s'ils sont illisibles. */
function readFavorites(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

/** Partage la liste des favoris avec tous les composants placés à l'intérieur. */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  // Passe à true quand les favoris enregistrés ont été lus.
  const [isLoaded, setIsLoaded] = useState(false);

  // Le localStorage n'existe pas sur le serveur : on le lit une fois la page
  // affichée dans le navigateur, sinon les deux affichages seraient différents.
  useEffect(() => {
    // Ce deuxième affichage est voulu, et il n'a lieu qu'une fois.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFavorites(readFavorites());
    setIsLoaded(true);
  }, []);

  /** Ajoute le logement aux favoris, ou le retire s'il y est déjà. */
  function toggleFavorite(id: string) {
    // Déjà en favori : on garde tous les autres. Sinon, on l'ajoute à la fin.
    const newFavorites = favorites.includes(id)
      ? favorites.filter((favorite) => favorite !== id)
      : [...favorites, id];

    setFavorites(newFavorites);

    // On enregistre la liste, pour la retrouver à la prochaine visite.
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
    } catch {
      // Stockage bloqué par le navigateur : les favoris marchent jusqu'à la fermeture.
    }
  }

  return (
    <FavoritesContext value={{ favorites, isLoaded, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}

/** Donne accès aux favoris depuis n'importe quel composant. */
export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites doit être utilisé dans FavoritesProvider.");
  }

  return context;
}
