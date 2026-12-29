import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { MyCounterApp } from "./MyCounterApp";

const handleAddMock = vi.fn();
const hanldeSubtractMock = vi.fn();
const hanldeReseMock = vi.fn();

vi.mock("../hooks/useCounter", () => ({
  useCounter: () => ({
    counter: 20,
    handleAdd: handleAddMock,
    handleReset: hanldeReseMock,
    handleSubstractÍ: hanldeSubtractMock,
  }),
}));

describe("MycounterApp", () => {
  test("should render component", () => {
    render(<MyCounterApp />);

    expect(screen.getByRole("heading", { level: 1 }).innerHTML).toContain(
      `counter: 20`,
    );

    expect(screen.getByRole("button", { name: "+1" }).innerHTML).toBeDefined();
    expect(screen.getByRole("button", { name: "-1" }).innerHTML).toBeDefined();
    expect(
      screen.getByRole("button", { name: "Reset" }).innerHTML,
    ).toBeDefined();
  });

  test("should call handleAdd if button is clicked", () => {
    render(<MyCounterApp />);

    const button = screen.getByRole("button", { name: "+1" });

    fireEvent.click(button);

    expect(handleAddMock).toHaveBeenCalled()
    expect(handleAddMock).toHaveBeenCalledTimes(1)
    expect(hanldeSubtractMock).not.toHaveBeenCalled()
    expect(hanldeReseMock).not.toHaveBeenCalled()
  });
});
