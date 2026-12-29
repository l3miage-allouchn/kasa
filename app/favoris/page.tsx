import type { Metadata } from "next";
import FavoriteList from "@/components/FavoriteList/FavoriteList";
import { getProperties } from "@/lib/api";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Vos favoris",
  description:
    "Retrouvez tous les logements Kasa que vous avez ajoutés à vos favoris.",
};

/** Page « Vos favoris » : les logements ajoutés avec le bouton ♥. */
export default async function FavoritesPage() {
  // Le serveur ne connaît pas les favoris, ils sont dans le navigateur. Il envoie
  // donc tous les logements, et FavoriteList garde les bons.
  const properties = await getProperties();

  return (
    <>
      <div className={styles.intro}>
        <h1 className={styles.title}>Vos favoris</h1>
        <p className={styles.text}>
          Retrouvez ici tous les logements que vous avez aimés.
          <br />
          Prêts à réserver ? Un simple clic et votre prochain séjour est en
          route.
        </p>
      </div>

      <FavoriteList properties={properties} />
    </>
  );
}
