// Ajoute des vérifications faciles à lire, comme toBeInTheDocument().
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vide la page après chaque test, pour que le suivant reparte de zéro.
afterEach(() => {
  cleanup();
});
