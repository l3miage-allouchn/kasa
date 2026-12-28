import Image from "next/image";
import styles from "./Footer.module.css";

/** Bas de page : logo et copyright. */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Image src="/logo-maison.svg" alt="" width={46} height={52} />
      <p className={styles.copyright}>© 2025 Kasa. All rights reserved</p>
    </footer>
  );
}
