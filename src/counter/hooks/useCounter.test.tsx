import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";

describe("useCounter", () => {
    //cada prueba es efimera entonces para hacer que la inicializacion de cada render del customHook se puede usar el before Each para refactorizar
  test("should initialize with default value", () => {
    const { result } = renderHook(() => useCounter());

    expect(result.current.counter).toBe(5);
  });

  const initialValue = 10;
  test("should initialize with custom value", () => {
    const { result } = renderHook(() => useCounter(initialValue));

    expect(result.current.counter).toBe(initialValue);
  });

  //para probar los handle y simular el cambio se usa la funcion act del testing library

  test("should increase counter when handleAdd is called", () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.handleAdd());
    //en un caso que se quisiera sumar +2 cada cambio de estado debe de tener su propio act

    expect(result.current.counter).toBe(6);
  });

  test("should decrease counter when handleSubstract is called", () => {
    const { result } = renderHook(() => useCounter());

    act(() => result.current.handleSubstract());

    expect(result.current.counter).toBe(4);
  });

  test("should reset counter when handleReset is called", () => {
    const { result } = renderHook(() => useCounter());

    act(() => result.current.handleReset());

    expect(result.current.counter).toBe(5);
  });
});
