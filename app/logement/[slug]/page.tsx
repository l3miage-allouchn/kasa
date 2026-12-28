import Link from "next/link";
import { notFound } from "next/navigation";
import Carousel from "@/components/Carousel/Carousel";
import Collapse from "@/components/Collapse/Collapse";
import HostCard from "@/components/HostCard/HostCard";
import { ArrowLeftIcon, LocationIcon } from "@/components/Icons/Icons";
import { getPropertyBySlug } from "@/lib/api";
import styles from "./page.module.css";

/** Page d'un logement. Le slug vient de l'adresse : /logement/appartement-cosy */
export default async function PropertyPage({
  params,
}: PageProps<"/logement/[slug]">) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  // Slug inconnu : Next.js arrête ici et affiche app/not-found.tsx.
  if (!property) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>
        <ArrowLeftIcon />
        Retour aux annonces
      </Link>

      <div className={styles.layout}>
        <Carousel pictures={property.pictures} title={property.title} />

        <article className={styles.details}>
          <h1 className={styles.title}>{property.title}</h1>
          {property.location && (
            <p className={styles.location}>
              <LocationIcon />
              {property.location}
            </p>
          )}
          <p className={styles.price}>
            <strong>{property.price_per_night}€</strong> par nuit
          </p>

          <Collapse title="Description">
            <p className={styles.description}>{property.description}</p>
          </Collapse>

          <Collapse title="Équipements">
            <ul className={styles.tags}>
              {property.equipments.map((equipment) => (
                <li key={equipment} className={styles.tag}>
                  {equipment}
                </li>
              ))}
            </ul>
          </Collapse>

          <h2 className={styles.subtitle}>Catégorie</h2>
          <ul className={styles.tags}>
            {property.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </article>

        <div className={styles.host}>
          <HostCard host={property.host} rating={property.rating_avg} />
        </div>
      </div>
    </div>
  );
}
