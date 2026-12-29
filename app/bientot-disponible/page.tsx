import type { Metadata } from "next";
import BackLink from "@/components/BackLink/BackLink";

export const metadata: Metadata = {
  title: "Bientôt disponible",
  description:
    "Cette page du site Kasa sera bientôt disponible.",
};

/** Page affichée pour les fonctions prévues dans le sprint 2. */
export default function ComingSoonPage() {
  return (
    <>
      <BackLink>Retour</BackLink>
      <h1>Bientôt disponible</h1>
      <p>Cette page n’est pas encore prête. Revenez un peu plus tard !</p>
    </>
  );
}
