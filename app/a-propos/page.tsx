import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez Kasa et sa mission : des logements de qualité et des échanges chaleureux entre hôtes et voyageurs.",
};

/** Page « À propos » : présentation de Kasa et de sa mission. */
export default function AboutPage() {
  return (
    <>
      <div className={styles.intro}>
        <h1 className={styles.title}>À propos</h1>
        <p>
          Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se
          sentir bien.
        </p>
        <p>
          Depuis notre création, nous mettons en relation des voyageurs en quête
          d’authenticité avec des hôtes passionnés qui aiment partager leur
          région et leurs bonnes adresses.
        </p>
      </div>

      {/* Grande image visible dès l'ouverture : on la charge en priorité. */}
      <Image
        src="/a-propos-foret.jpg"
        alt="Maison en bois avec une terrasse, entourée d’arbres"
        width={1113}
        height={456}
        sizes="(min-width: 72rem) 1115px, 100vw"
        preload
        fetchPriority="high"
        className={styles.picture}
      />

      <section className={styles.mission} aria-labelledby="mission">
        <div className={styles.goals}>
          <h2 id="mission" className={styles.missionTitle}>
            Notre mission est simple :
          </h2>
          <ol className={styles.list}>
            <li>Offrir une plateforme fiable et simple d’utilisation</li>
            <li>Proposer des hébergements variés et de qualité</li>
            <li>
              Favoriser des échanges humains et chaleureux entre hôtes et
              voyageurs
            </li>
          </ol>
        </div>

        <Image
          src="/a-propos-chalet.jpg"
          alt="Chalet au toit pointu, avec de grandes fenêtres éclairées"
          width={492}
          height={456}
          sizes="(min-width: 64rem) 494px, 100vw"
          className={styles.missionPicture}
        />

        <p className={styles.conclusion}>
          Que vous cherchiez un appartement cosy en centre-ville, une maison en
          bord de mer ou un chalet à la montagne, Kasa vous accompagne pour que
          chaque séjour devienne un souvenir inoubliable.
        </p>
      </section>
    </>
  );
}
