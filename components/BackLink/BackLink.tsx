import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@/components/Icons/Icons";
import styles from "./BackLink.module.css";

type BackLinkProps = {
  children: ReactNode;
};

/** Lien gris avec une flèche, qui ramène à l'accueil. */
export default function BackLink({ children }: BackLinkProps) {
  return (
    <Link href="/" className={styles.back}>
      <ArrowLeftIcon />
      {children}
    </Link>
  );
}
