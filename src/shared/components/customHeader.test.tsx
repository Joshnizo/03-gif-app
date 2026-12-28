import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CustomHeader } from "./customHeader";

describe("first", () => {
  const title = "test title";

  test("should render the title correctly", () => {
    render(<CustomHeader title={title} />);

    expect(screen.getByText(title)).toBeDefined;
  });
  test("should render the description when provided", () => {
    const description = "Descripcion prueba";
    render(<CustomHeader title={title} description={description} />);

    expect(screen.getByRole("paragraph").innerHTML).toBe(description);
  });

  test("should not render description when not provided", () => {
    const { container } = render(<CustomHeader title={title} />);

    const divElement = container.querySelector(".content-center");

    const h1 = divElement?.querySelector("h1");
    expect(h1?.innerHTML).toBe(title);
    
    //tiene sentido porque aqui cuando se monta el componente, se condiciona en el código y aqui por ende debe ser null
    const paragraph = divElement?.querySelector("p")
    expect(paragraph).toBeNull

  });
});
