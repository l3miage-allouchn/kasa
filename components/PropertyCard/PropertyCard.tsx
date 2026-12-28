import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton/FavoriteButton";
import type { Property } from "@/lib/types";
import styles from "./PropertyCard.module.css";

type PropertyCardProps = {
  property: Property;
  /** true si la photo est visible dès l'ouverture : elle est chargée tout de suite. */
  eager?: boolean;
};

/**
 * Carte d'un logement. Le lien est dans le titre, et le CSS l'étend à toute
 * la carte : le bouton ♥ est ainsi posé à côté du lien, et pas à l'intérieur.
 */
export default function PropertyCard({
  property,
  eager = false,
}: PropertyCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.picture}>
        {property.cover && (
          <Image
            src={property.cover}
            alt={`Photo du logement ${property.title}`}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 72rem) 356px, (min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
            className={styles.image}
          />
        )}
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>
          <Link href={`/logement/${property.slug}`} className={styles.link}>
            {property.title}
          </Link>
        </h2>
        {property.location && (
          <p className={styles.location}>{property.location}</p>
        )}
        <p className={styles.price}>
          <strong>{property.price_per_night}€</strong> par nuit
        </p>
      </div>

      <FavoriteButton id={property.id} title={property.title} />
    </article>
  );
}
