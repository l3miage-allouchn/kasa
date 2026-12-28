import { getProperties } from "@/lib/api";

/** Page d'accueil : liste provisoire des logements, sans design. */
export default async function HomePage() {
  const properties = await getProperties();

  return (
    <>
      <h1>Chez vous, partout et ailleurs</h1>
      <ul>
        {properties.map((property) => (
          <li key={property.id}>
            {`${property.title} : ${property.price_per_night} € par nuit`}
          </li>
        ))}
      </ul>
    </>
  );
}
