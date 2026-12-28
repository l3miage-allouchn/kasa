import PropertyCard from "@/components/PropertyCard/PropertyCard";
import { getProperties } from "@/lib/api";
import styles from "./PropertyList.module.css";

/** Récupère les logements et les affiche dans une grille de cartes. */
export default async function PropertyList() {
  const properties = await getProperties();

  return (
    <ul className={styles.grid}>
      {properties.map((property) => (
        <li key={property.id}>
          <PropertyCard property={property} />
        </li>
      ))}
    </ul>
  );
}
