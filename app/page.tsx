import Image from "next/image";
import PropertyCard from "@/components/PropertyCard/PropertyCard";
import { getProperties } from "@/lib/api";
import styles from "./page.module.css";

const steps = [
  {
    title: "Recherchez",
    text: "Entrez votre destination, vos dates et laissez Kasa faire le reste",
  },
  {
    title: "Réservez",
    text: "Profitez d’une plateforme sécurisée et de profils d’hôtes vérifiés.",
  },
  {
    title: "Vivez l’expérience",
    text: "Installez-vous, profitez de votre séjour, et sentez-vous chez vous, partout.",
  },
];

/** Page d'accueil : présentation, liste des logements et fonctionnement de Kasa. */
export default async function HomePage() {
  const properties = await getProperties();

  return (
    <>
      <div className={styles.intro}>
        <h1 className={styles.title}>Chez vous, partout et ailleurs</h1>
        <p className={styles.text}>
          Avec Kasa, vivez des séjours uniques dans des hébergements chaleureux,
          sélectionnés avec soin par nos hôtes.
        </p>
      </div>

      {/* Grande image visible dès l'ouverture : on la charge en priorité. */}
      <Image
        src="/accueil.jpg"
        alt="Maison en bois moderne au milieu des herbes hautes"
        width={1113}
        height={456}
        sizes="(min-width: 72rem) 1115px, 100vw"
        preload
        fetchPriority="high"
        className={styles.hero}
      />

      <ul className={styles.grid}>
        {properties.map((property) => (
          <li key={property.id}>
            <PropertyCard property={property} />
          </li>
        ))}
      </ul>

      <section className={styles.how} aria-labelledby="comment-ca-marche">
        <h2 id="comment-ca-marche" className={styles.howTitle}>
          Comment ça marche ?
        </h2>
        <p className={styles.howText}>
          Que vous partiez pour un week-end improvisé, des vacances en famille
          ou un voyage professionnel, Kasa vous aide à trouver un lieu qui vous
          ressemble.
        </p>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
