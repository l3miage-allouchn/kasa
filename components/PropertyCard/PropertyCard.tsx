import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/types";
import styles from "./PropertyCard.module.css";

type PropertyCardProps = {
  property: Property;
};

/**
 * Carte d'un logement. Le lien est dans le titre, et le CSS l'étend à toute
 * la carte : un bouton pourra être ajouté sans être placé à l'intérieur du lien.
 */
export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.picture}>
        {property.cover && (
          <Image
            src={property.cover}
            alt={`Photo du logement ${property.title}`}
            fill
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
    </article>
  );
}
