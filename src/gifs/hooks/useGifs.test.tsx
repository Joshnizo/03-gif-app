import { act, renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import * as gifActions from "../actions/get-gif-by-query.actions";

describe("usegIFS", () => {
  test("should return defautl defautl values and methods", () => {
    const { result } = renderHook(() => useGifs());
    expect(result.current.gifs.length).toBe(0);
    expect(result.current.previousTerms.length).toBe(0);
    expect(result.current.handleSearch.length).toBeDefined();
    expect(result.current.handleTermClick.length).toBeDefined();
  });

  test("should return a list of gifs", async () => {
    //hanldeSearch
    const { result } = renderHook(() => useGifs());

    await act(() => result.current.handleSearch("goku"));

    expect(result.current.gifs.length).toBe(10);
  });

  test("should return a list of gifs when hanldeTermClick is called", async () => {
    const { result } = renderHook(() => useGifs());

    await act(() => result.current.handleTermClick("goku"));

    expect(result.current.gifs.length).toBe(10);
  });

  test("should return a list of gifs from cache", async () => {
    const { result } = renderHook(() => useGifs());

    await act(() => result.current.handleTermClick("goku"));

    expect(result.current.gifs.length).toBe(10);

    vi.spyOn(gifActions, "getGifsByQuery").mockRejectedValue(
      new Error("This is my custom error"),
    );

    await act(() => result.current.handleTermClick("goku"));

    expect(result.current.gifs.length).toBe(10);
  });

  test("should not returno more than 8 previous terms", async () => {
    const { result } = renderHook(() => useGifs());

    vi.spyOn(gifActions, "getGifsByQuery").mockResolvedValue([]);

    await act(async () => {
      await result.current.handleSearch("goku1");
    });
    await act(async () => {
      await result.current.handleSearch("goku2");
    });
    await act(async () => {
      await result.current.handleSearch("goku3");
    });
    await act(async () => {
      await result.current.handleSearch("goku4");
    });
    await act(async () => {
      await result.current.handleSearch("goku5");
    });
    await act(async () => {
      await result.current.handleSearch("goku6");
    });
    await act(async () => {
      await result.current.handleSearch("goku7");
    });
    await act(async () => {
      await result.current.handleSearch("goku8");
    });
    await act(async () => {
      await result.current.handleSearch("goku9");
    });
    //Esta prueba sirve para validar que el length solo sea de 8
    expect(result.current.previousTerms.length).toBe(8);
    //Esta prueba sirve para validar que siempre envie los ultimos 8 items
    expect(result.current.previousTerms).toStrictEqual([
      "goku9",
      "goku8",
      "goku7",
      "goku6",
      "goku5",
      "goku4",
      "goku3",
      "goku2",
    ]);
  });
});
