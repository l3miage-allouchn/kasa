import FavoriteList from "@/components/FavoriteList/FavoriteList";
import { getProperties } from "@/lib/api";
import styles from "./page.module.css";

/** Page « Vos favoris » : les logements ajoutés avec le bouton ♥. */
export default async function FavoritesPage() {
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
