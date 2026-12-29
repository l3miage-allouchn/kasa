"use client";

import { HeartIcon } from "@/components/Icons/Icons";
import { useFavorites } from "@/context/FavoritesContext";
import styles from "./FavoriteButton.module.css";

type FavoriteButtonProps = {
  id: string;
  title: string;
};

/** Bouton ♥ : ajoute un logement aux favoris ou le retire. */
export default function FavoriteButton({ id, title }: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`${title} dans mes favoris`}
      // true si le logement est en favori. Le CSS s'en sert pour le rouge.
      aria-pressed={favorites.includes(id)}
      onClick={() => toggleFavorite(id)}
    >
      <HeartIcon />
    </button>
  );
}
