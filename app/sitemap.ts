import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/api";

// Adresse du site : celle de SITE_URL en ligne, sinon celle de l'ordinateur.
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

/** Crée /sitemap.xml : la liste des pages à faire connaître à Google. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getProperties();

  return [
    { url: siteUrl },
    { url: `${siteUrl}/a-propos` },
    ...properties.map((property) => ({
      url: `${siteUrl}/logement/${property.slug}`,
    })),
  ];
}
