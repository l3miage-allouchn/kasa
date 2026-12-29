"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { login } from "@/lib/api";

const SEVEN_DAYS = 60 * 60 * 24 * 7; // en secondes, comme la durée du token

export type LoginState = {
  error: string;
  email: string;
};

/**
 * Connecte la personne, puis la renvoie à l'accueil.
 * Cette fonction s'exécute sur le serveur.
 * @returns Le message d'erreur à afficher si la connexion échoue.
 */
export async function loginAction(
  previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  // Ce que la personne a écrit dans le formulaire.
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  let token: string | null;

  // L'API vérifie les identifiants. Si elle ne répond pas, on le dit.
  try {
    token = await login(email, password);
  } catch {
    return {
      error: "Connexion impossible pour le moment. Réessayez plus tard.",
      email,
    };
  }

  // Même message dans les deux cas, pour ne pas révéler quels emails existent.
  if (!token) {
    return { error: "Email ou mot de passe incorrect.", email };
  }

  // Connexion réussie : on garde le token dans un cookie protégé.
  const cookieStore = await cookies();
  cookieStore.set("kasa-token", token, {
    httpOnly: true, // illisible par le JavaScript de la page
    sameSite: "lax", // pas envoyé par les formulaires d'un autre site
    secure: process.env.NODE_ENV === "production", // HTTPS seulement, en ligne
    maxAge: SEVEN_DAYS,
  });

  redirect("/");
}
