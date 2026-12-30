import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useGifs } from "./useGifs";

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
  });
});
