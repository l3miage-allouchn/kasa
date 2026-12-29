"use client";

import Image from "next/image";
import { useRef } from "react";
import ButtonLink from "@/components/ButtonLink/ButtonLink";
import { CloseIcon, MenuIcon } from "@/components/Icons/Icons";
import NavLink from "@/components/NavLink/NavLink";
import styles from "./MobileMenu.module.css";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/messagerie", label: "Messagerie" },
  { href: "/favoris", label: "Favoris" },
  { href: "/connexion", label: "Connexion" },
];

/**
 * Menu affiché sur petit écran : un bouton qui ouvre un panneau de liens.
 * La balise <dialog> gère elle-même la touche Échap et le focus clavier.
 */
export default function MobileMenu() {
  // Donne accès à la balise <dialog>, pour l'ouvrir et la fermer.
  const dialogRef = useRef<HTMLDialogElement>(null);

  /** Ouvre le menu par-dessus la page. */
  function openMenu() {
    dialogRef.current?.showModal();
  }

  /** Ferme le menu, avec la croix ou après un clic sur un lien. */
  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <div className={styles.menu}>
      <button
        type="button"
        className={styles.openButton}
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <MenuIcon />
      </button>

      <dialog ref={dialogRef} className={styles.panel} aria-label="Menu">
        <div className={styles.top}>
          <Image src="/logo-maison.svg" alt="" width={46} height={52} />
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Fermer le menu"
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} onClick={closeMenu}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.add}>
          <ButtonLink href="/bientot-disponible" onClick={closeMenu}>
            Ajouter un logement
          </ButtonLink>
        </div>
      </dialog>
    </div>
  );
}
