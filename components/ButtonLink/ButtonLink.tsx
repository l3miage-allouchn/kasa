import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
};

/** Lien vers une autre page, avec l'apparence d'un bouton rouge. */
export default function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={styles.button}>
      {children}
    </Link>
  );
}
