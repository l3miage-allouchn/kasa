"use client";

import PropertyCard from "@/components/PropertyCard/PropertyCard";
import { useFavorites } from "@/context/FavoritesContext";
import type { Property } from "@/lib/types";
import styles from "./FavoriteList.module.css";

type FavoriteListProps = {
  properties: Property[];
};

/** Affiche, parmi tous les logements, seulement ceux qui sont en favori. */
export default function FavoriteList({ properties }: FavoriteListProps) {
  const { favorites, isLoaded } = useFavorites();

  // Favoris pas encore lus : on n'affiche rien, pour ne pas dire à tort
  // que la liste est vide.
  if (!isLoaded) {
    return null;
  }

  // On garde seulement les logements dont l'identifiant est dans les favoris.
  const favoriteProperties = properties.filter((property) =>
    favorites.includes(property.id),
  );

  if (favoriteProperties.length === 0) {
    return (
      <p className={styles.empty}>Vous n’avez pas encore de favoris.</p>
    );
  }

  return (
    <ul className={styles.grid}>
      {favoriteProperties.map((property, index) => (
        <li key={property.id}>
          {/* La première ligne de cartes est visible dès l'ouverture. */}
          <PropertyCard property={property} eager={index < 3} />
        </li>
      ))}
    </ul>
  );
}
