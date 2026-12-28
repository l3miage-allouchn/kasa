import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Carousel from "./Carousel";

const threePictures = ["/photo-1.jpg", "/photo-2.jpg", "/photo-3.jpg"];

describe("Carousel", () => {
  it("affiche la première photo au départ", () => {
    render(<Carousel pictures={threePictures} title="Studio" />);

    expect(screen.getByAltText("Studio, photo 1 sur 3")).toBeInTheDocument();
  });

  it("affiche la photo suivante", async () => {
    const user = userEvent.setup();
    render(<Carousel pictures={threePictures} title="Studio" />);

    await user.click(screen.getByRole("button", { name: "Photo suivante" }));

    expect(screen.getByAltText("Studio, photo 2 sur 3")).toBeInTheDocument();
  });

  it("revient à la première photo après la dernière", async () => {
    const user = userEvent.setup();
    render(<Carousel pictures={threePictures} title="Studio" />);
    const nextButton = screen.getByRole("button", { name: "Photo suivante" });

    await user.click(nextButton);
    await user.click(nextButton);
    expect(screen.getByAltText("Studio, photo 3 sur 3")).toBeInTheDocument();

    await user.click(nextButton);
    expect(screen.getByAltText("Studio, photo 1 sur 3")).toBeInTheDocument();
  });

  it("va à la dernière photo avant la première", async () => {
    const user = userEvent.setup();
    render(<Carousel pictures={threePictures} title="Studio" />);

    await user.click(screen.getByRole("button", { name: "Photo précédente" }));

    expect(screen.getByAltText("Studio, photo 3 sur 3")).toBeInTheDocument();
  });

  it("n'affiche pas de flèches avec une seule photo", () => {
    render(<Carousel pictures={["/photo-1.jpg"]} title="Studio" />);

    expect(screen.getByAltText("Studio, photo 1 sur 1")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
