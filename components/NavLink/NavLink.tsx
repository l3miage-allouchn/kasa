"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./NavLink.module.css";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

/** Lien du menu. Il devient rouge et gras quand on est sur sa page. */
export default function NavLink({ href, children, onClick }: NavLinkProps) {
  // Adresse de la page affichée, par exemple "/a-propos".
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={styles.link}
      // Dit aussi aux lecteurs d'écran que c'est la page actuelle.
      aria-current={pathname === href ? "page" : undefined}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
