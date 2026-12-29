"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronIcon } from "@/components/Icons/Icons";
import styles from "./Carousel.module.css";

type CarouselProps = {
  pictures: string[];
  title: string;
};

/** Carrousel : une grande photo avec des flèches, et des petites photos cliquables. */
export default function Carousel({ pictures, title }: CarouselProps) {
  // Numéro de la photo affichée. On compte à partir de 0.
  const [index, setIndex] = useState(0);
  const lastIndex = pictures.length - 1;

  /** Photo suivante. Après la dernière, on revient à la première. */
  function showNext() {
    setIndex(index === lastIndex ? 0 : index + 1);
  }

  /** Photo précédente. Avant la première, on va à la dernière. */
  function showPrevious() {
    setIndex(index === 0 ? lastIndex : index - 1);
  }

  // Aucune photo : on n'affiche pas le carrousel.
  if (pictures.length === 0) {
    return null;
  }

  return (
    <section className={styles.carousel} aria-label="Photos du logement">
      <div className={styles.main}>
        {/* key change avec la photo : React recrée l'image et relance le fondu. */}
        <Image
          key={index}
          src={pictures[index]}
          alt={`${title}, photo ${index + 1} sur ${pictures.length}`}
          fill
          sizes="(min-width: 64rem) 616px, 100vw"
          loading="eager"
          className={styles.mainImage}
        />

        {/* Pas de flèches s'il n'y a qu'une photo. */}
        {pictures.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.arrow} ${styles.previous}`}
              aria-label="Photo précédente"
              onClick={showPrevious}
            >
              <ChevronIcon />
            </button>
            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              aria-label="Photo suivante"
              onClick={showNext}
            >
              <ChevronIcon />
            </button>
          </>
        )}
      </div>

      {/* Les petites photos de la maquette : les photos 2 à 5. */}
      {pictures.length > 1 && (
        <div className={styles.thumbnails}>
          {/* position repart de 0, alors que la liste commence à la photo 1 :
              on ajoute donc 1 pour ouvrir la bonne photo. */}
          {pictures.slice(1, 5).map((picture, position) => (
            <button
              key={picture}
              type="button"
              className={styles.thumbnail}
              onClick={() => setIndex(position + 1)}
            >
              <Image
                src={picture}
                alt={`Afficher la photo ${position + 2}`}
                fill
                sizes="(min-width: 48rem) 25vw, 50vw"
                className={styles.image}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
