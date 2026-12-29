import Image from "next/image";
import Link from "next/link";
import { HeartIcon, MessageIcon, UserIcon } from "@/components/Icons/Icons";
import MobileMenu from "@/components/MobileMenu/MobileMenu";
import styles from "./Header.module.css";

/** Haut de page : navigation principale et logo. */
export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Navigation principale">
        <ul className={styles.links}>
          <li>
            <Link href="/" className={styles.link}>
              Accueil
            </Link>
          </li>
          <li>
            <Link href="/a-propos" className={styles.link}>
              À propos
            </Link>
          </li>
        </ul>

        <Link href="/" className={styles.logo} aria-label="Kasa, page d'accueil">
          {/* Le CSS affiche la maison sur mobile et le logo complet au-delà. */}
          <Image
            src="/logo-maison.svg"
            alt=""
            width={46}
            height={52}
            loading="eager"
            className={styles.logoMobile}
          />
          <Image
            src="/logo.svg"
            alt=""
            width={114}
            height={40}
            loading="eager"
            className={styles.logoDesktop}
          />
        </Link>

        <ul className={styles.icons}>
          <li>
            <Link href="/bientot-disponible" className={styles.addLink}>
              +Ajouter un logement
            </Link>
          </li>
          <li>
            <Link href="/favoris" className={styles.icon} aria-label="Favoris">
              <HeartIcon />
            </Link>
          </li>
          <li>
            <Link
              href="/messagerie"
              className={styles.icon}
              aria-label="Messagerie"
            >
              <MessageIcon />
            </Link>
          </li>
          <li>
            <Link
              href="/connexion"
              className={styles.icon}
              aria-label="Connexion"
            >
              <UserIcon />
            </Link>
          </li>
        </ul>

        <MobileMenu />
      </nav>
    </header>
  );
}
