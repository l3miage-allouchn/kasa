import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/LoginForm/LoginForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Connexion",
  description:
    "Connectez-vous à Kasa pour retrouver vos réservations et vos annonces.",
};

/** Page de connexion. */
export default function LoginPage() {
  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Heureux de vous revoir</h1>
      <p className={styles.text}>
        Connectez-vous pour retrouver vos réservations, vos annonces et tout ce
        qui rend vos séjours uniques.
      </p>

      <LoginForm />

      <Link href="/bientot-disponible" className={styles.link}>
        Mot de passe oublié
      </Link>
      <Link href="/bientot-disponible" className={styles.link}>
        Pas encore de compte ? <strong>Inscrivez-vous</strong>
      </Link>
    </div>
  );
}
