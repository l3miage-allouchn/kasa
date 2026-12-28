import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kasa",
  description: "Location de logements entre particuliers, partout en France.",
};

/** Structure commune à toutes les pages du site. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
