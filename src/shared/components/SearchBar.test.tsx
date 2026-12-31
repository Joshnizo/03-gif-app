import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import SearchBar from "./SearchBar";

describe("SearchBar", () => {
  test("should render searchbar correctly", () => {
    const { container } = render(<SearchBar onQuery={() => {}} />);

    expect(container).toMatchSnapshot();
    expect(screen.getByRole("textbox")).toBeDefined();
    expect(screen.getByRole("button")).toBeDefined();
  });

  test("should call onQuery with the correct value after 700ms", async () => {
    const inputValue = "test";
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: inputValue } });

    //para no tener que hacer un async y await manual el testing-library tiene el waitfor para esperar que la funcion haya sido llamada con el vlaor esperado
    //si no se pone el await es como si no hubiera codigo y la prueba pasaria
    await waitFor(() => {
      expect(onQuery).toHaveBeenCalled();
      expect(onQuery).toHaveBeenCalledWith(inputValue);
    });
  });

  //Clase 109: prueba de efectos (useEffect || debounce)
  test("should call only once with the last value (debounce)", async () => {
    const inputValue = "test";
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "t" } });
    fireEvent.change(input, { target: { value: "te" } });
    fireEvent.change(input, { target: { value: "tes" } });
    fireEvent.change(input, { target: { value: inputValue } });

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalledWith(inputValue);
      expect(onQuery).toHaveBeenCalledTimes(1);
    });
  });

  test("should call onQuery when button clicked with the input value", () => {
    const inputValue = "test";
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: inputValue } });

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(onQuery).toHaveBeenCalledTimes(1);
    expect(onQuery).toHaveBeenCalledWith(inputValue);
  });

  test("should the input has the correct placeholder value", () => {
    const value = "Buscar Gif";

    render(<SearchBar onQuery={() => {}} placeholder={value} />);

    expect(screen.getByPlaceholderText(value)).toBeDefined();
  });

  test("should the input has the correct placeholder value", () => {
    render(<SearchBar onQuery={() => {}} />);

    expect(screen.getByPlaceholderText('Buscar')).toBeDefined();
  });
});
