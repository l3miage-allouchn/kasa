import ButtonLink from "@/components/ButtonLink/ButtonLink";
import styles from "./not-found.module.css";

/** Page 404 : adresse inconnue ou logement qui n'existe pas. */
export default function NotFoundPage() {
  return (
    <div className={styles.notFound}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.text}>
        Il semble que la page que vous cherchez ait pris des vacances… ou n’ait
        jamais existé.
      </p>
      <div className={styles.buttons}>
        <ButtonLink href="/">Accueil</ButtonLink>
        <ButtonLink href="/#logements">Logements</ButtonLink>
      </div>
    </div>
  );
}
