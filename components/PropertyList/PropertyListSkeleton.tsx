import styles from "./PropertyList.module.css";

const placeholders = [1, 2, 3, 4, 5, 6];

/** Cartes grises affichées pendant le chargement des logements. */
export default function PropertyListSkeleton() {
  return (
    <div role="status">
      <span className="visually-hidden">Chargement des logements…</span>
      <div className={styles.grid} aria-hidden="true">
        {placeholders.map((placeholder) => (
          <div key={placeholder} className={styles.skeleton} />
        ))}
      </div>
    </div>
  );
}
