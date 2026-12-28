import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { FavoritesProvider } from "@/context/FavoritesContext";
import FavoriteButton from "./FavoriteButton";

/** Affiche le bouton ♥ d'un logement, comme sur le site. */
function renderButton() {
  return render(
    <FavoritesProvider>
      <FavoriteButton id="1" title="Studio" />
    </FavoritesProvider>,
  );
}

describe("FavoriteButton", () => {
  // Chaque test commence sans aucun favori enregistré.
  beforeEach(() => {
    localStorage.clear();
  });

  it("ajoute le logement aux favoris", async () => {
    const user = userEvent.setup();
    renderButton();
    const button = screen.getByRole("button", {
      name: "Studio dans mes favoris",
    });
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("retire le logement des favoris au deuxième clic", async () => {
    const user = userEvent.setup();
    renderButton();
    const button = screen.getByRole("button");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("garde le favori quand on quitte la page et qu'on revient", async () => {
    const user = userEvent.setup();
    const { unmount } = renderButton();
    await user.click(screen.getByRole("button"));

    // On enlève tout de la page, puis on l'affiche à nouveau.
    unmount();
    renderButton();

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });
});
