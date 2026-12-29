import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import { FavoritesProvider } from "@/context/FavoritesContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Kasa | Location de logements entre particuliers",
    template: "%s | Kasa", // %s est remplacé par le titre de chaque page
  },
  description:
    "Louez un appartement ou une maison entre particuliers, partout en France, avec Kasa.",
};

/** Structure commune à toutes les pages : header, contenu, footer. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={inter.className}>
      <body>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1}>
          <FavoritesProvider>{children}</FavoritesProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
