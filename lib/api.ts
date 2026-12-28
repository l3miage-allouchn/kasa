// Provoque une erreur si ce fichier est importé dans du code envoyé au navigateur.
import "server-only";
import type { Property, PropertyDetails } from "@/lib/types";

/**
 * Appelle l'API Kasa, sans garder la réponse en cache.
 * @param path Chemin de la route, par exemple "/api/properties".
 * @param options Options de fetch, par exemple la méthode POST.
 * @throws Une erreur si l'adresse de l'API n'est pas configurée.
 */
async function callApi(
  path: string,
  options?: RequestInit,
): Promise<Response> {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error("API_URL est absente : voir le fichier .env.example.");
  }

  return fetch(`${apiUrl}${path}`, { ...options, cache: "no-store" });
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

/**
 * Vérifie l'email et le mot de passe auprès de l'API.
 * @returns Le token de connexion, ou null si les identifiants sont incorrects.
 * @throws Une erreur si l'API ne répond pas correctement.
 */
export async function login(
  email: string,
  password: string,
): Promise<string | null> {
  const response = await callApi("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  // 400 : un champ est vide. 401 : l'email ou le mot de passe est faux.
  if (response.status === 400 || response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Connexion : erreur ${response.status}.`);
  }

  const { token } = await response.json();
  return token;
}
