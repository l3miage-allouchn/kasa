import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

/** Lien vers une autre page, avec l'apparence d'un bouton rouge. */
export default function ButtonLink({
  href,
  children,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={styles.button} onClick={onClick}>
      {children}
    </Link>
  );
}
