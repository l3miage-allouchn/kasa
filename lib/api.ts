// Provoque une erreur si ce fichier est importé dans du code envoyé au navigateur.
import "server-only";
import type { Property, PropertyDetails } from "@/lib/types";

/**
 * Appelle l'API Kasa, sans garder la réponse en cache.
 * @param path Chemin de la route, par exemple "/api/properties".
 * @throws Une erreur si l'adresse de l'API n'est pas configurée.
 */
async function callApi(path: string): Promise<Response> {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error("API_URL est absente : voir le fichier .env.example.");
  }

  return fetch(`${apiUrl}${path}`, { cache: "no-store" });
}

/**
 * Récupère tous les logements.
 * @throws Une erreur si l'API ne répond pas correctement.
 */
export async function getProperties(): Promise<Property[]> {
  const response = await callApi("/api/properties");

  if (!response.ok) {
    throw new Error(`Liste des logements : erreur ${response.status}.`);
  }

  return response.json();
}

/**
 * Récupère le détail d'un logement à partir de son identifiant.
 * @returns Le logement, ou null s'il n'existe pas.
 * @throws Une erreur si l'API ne répond pas correctement.
 */
export async function getPropertyById(
  id: string,
): Promise<PropertyDetails | null> {
  const response = await callApi(`/api/properties/${encodeURIComponent(id)}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Détail du logement : erreur ${response.status}.`);
  }

  return response.json();
}

/**
 * Récupère le détail d'un logement à partir de son slug.
 * L'API ne sait pas chercher par slug : on trouve d'abord l'identifiant
 * dans la liste, puis on demande le détail.
 * @returns Le logement, ou null si le slug est inconnu.
 */
export async function getPropertyBySlug(
  slug: string,
): Promise<PropertyDetails | null> {
  const properties = await getProperties();
  const property = properties.find((item) => item.slug === slug);

  return property ? getPropertyById(property.id) : null;
}
