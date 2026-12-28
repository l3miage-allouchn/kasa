import { getProperties } from "@/lib/api";

/** Page d'accueil : liste provisoire des logements, sans design. */
export default async function HomePage() {
  const properties = await getProperties();

  return (
    <main>
      <h1>Kasa</h1>
      <ul>
        {properties.map((property) => (
          <li key={property.id}>
            {`${property.title} : ${property.price_per_night} € par nuit`}
          </li>
        ))}
      </ul>
    </main>
  );
}
