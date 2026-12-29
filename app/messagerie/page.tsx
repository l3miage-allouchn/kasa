import BackLink from "@/components/BackLink/BackLink";
import styles from "./page.module.css";

/** Page de messagerie. Les conversations sont prévues dans le sprint 2. */
export default function MessagesPage() {
  return (
    <>
      <BackLink>Retour</BackLink>
      <h1 className={styles.title}>Messages</h1>
      <p>La messagerie n’est pas encore disponible.</p>
    </>
  );
}
