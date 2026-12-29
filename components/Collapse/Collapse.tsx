"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { ChevronIcon } from "@/components/Icons/Icons";
import styles from "./Collapse.module.css";

type CollapseProps = {
  title: string;
  children: ReactNode;
};

/** Bloc dépliable : un clic sur le titre montre ou cache le contenu. */
export default function Collapse({ title, children }: CollapseProps) {
  // Ouvert au départ, pour ressembler à la maquette.
  const [isOpen, setIsOpen] = useState(true);
  // Identifiant unique qui relie le bouton au contenu, pour les lecteurs d'écran.
  const contentId = useId();

  return (
    <section className={styles.collapse}>
      <h2 className={styles.title}>
        <button
          type="button"
          className={styles.button}
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen(!isOpen)}
        >
          {title}
          <ChevronIcon />
        </button>
      </h2>

      {/* Le contenu reste dans la page : le CSS le cache et anime l'ouverture. */}
      <div
        id={contentId}
        className={isOpen ? `${styles.panel} ${styles.open}` : styles.panel}
      >
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  );
}
