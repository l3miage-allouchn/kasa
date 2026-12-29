import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink/BackLink";
import Carousel from "@/components/Carousel/Carousel";
import Collapse from "@/components/Collapse/Collapse";
import HostCard from "@/components/HostCard/HostCard";
import { LocationIcon } from "@/components/Icons/Icons";
import { getPropertyBySlug } from "@/lib/api";
import styles from "./page.module.css";

/** Titre et description de la page, à partir du logement affiché. */
export async function generateMetadata({
  params,
}: PageProps<"/logement/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  // Logement inconnu : on garde le titre par défaut du site.
  if (!property) {
    return {};
  }

  return { title: property.title, description: property.description };
}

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

  // Fiche invisible pour Google : elle décrit le logement avec le vocabulaire
  // de schema.org. La note n'y est pas, car les logements ont 0 avis.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    name: property.title,
    description: property.description,
    address: property.location,
    image: property.pictures,
  };

  return (
    <div className={styles.page}>
      {/* On remplace "<" pour qu'un texte de l'API ne puisse pas fermer la
          balise et ajouter du code dans la page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <BackLink>Retour aux annonces</BackLink>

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
