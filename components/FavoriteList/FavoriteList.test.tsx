import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { FavoritesProvider } from "@/context/FavoritesContext";
import type { Property } from "@/lib/types";
import FavoriteList from "./FavoriteList";

/** Crée un faux logement pour le test. */
function createProperty(id: string, title: string): Property {
  return {
    id,
    title,
    slug: `logement-${id}`,
    description: null,
    cover: null,
    location: null,
    price_per_night: 100,
    rating_avg: 0,
    ratings_count: 0,
    host: { id: 1, name: "Alice", picture: null },
  };
}

describe("FavoriteList", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("affiche seulement les logements en favori", () => {
    const properties = [
      createProperty("1", "Appartement cosy"),
      createProperty("2", "Studio Marais"),
    ];
    // Seul le logement 1 est en favori.
    localStorage.setItem("kasa-favorites", JSON.stringify(["1"]));

    render(
      <FavoritesProvider>
        <FavoriteList properties={properties} />
      </FavoritesProvider>,
    );

    expect(screen.getByText("Appartement cosy")).toBeInTheDocument();
    expect(screen.queryByText("Studio Marais")).not.toBeInTheDocument();
  });
});
