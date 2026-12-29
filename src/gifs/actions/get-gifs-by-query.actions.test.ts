import { beforeEach, describe, expect, test, vi } from "vitest";
import { getGifsByQuery } from "./get-gif-by-query.actions";
import AxiosMockAdapter from "axios-mock-adapter";
import { giphyApi } from "../api/giphy.api";
import { giphySearchResponseMock } from "./../../../tests/mock/giphy.response.data";

describe("getGifsQuery", () => {
  let mock = new AxiosMockAdapter(giphyApi);

  beforeEach(() => {
    mock = new AxiosMockAdapter(giphyApi);
  });

  /*   test("should return a array of gifs", async () => {
    const gifs = await getGifsByQuery("goku");
    const [gif1] = gifs 

    //se usa para revisar que dos objetos tengan el mismo valor
    expect(gif1).toEqual({
        id: expect.any(String),
        height: expect.any(Number),
        width: expect.any(Number),
        title: expect.any(String),
        url: expect.any(String),
    })
  }); */

  test("should return a list of gifs", async () => {
    mock.onGet("/search").reply(200, giphySearchResponseMock);
    const gifs = await getGifsByQuery("goku");

    expect(gifs.length).toBe(10);

    gifs.forEach((gifs) => {
      expect(typeof gifs.id).toBe("string");
      expect(typeof gifs.title).toBe("string");
      expect(typeof gifs.url).toBe("string");
      expect(typeof gifs.width).toBe("number");
      expect(typeof gifs.height).toBe("number");
    });
  });

  test("should return an empty list of gifs", async () => {
    /*     mock.onGet("/search").reply(200, giphySearchResponseMock); */
    mock.restore();
    const gifs = await getGifsByQuery("");

    expect(gifs.length).toBe(0);
  });

  test("should handle an error when API returns error", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    mock.onGet("/search").reply(400, {
      data: {
        message: "Bad request",
      },
    });

    const gifs = await getGifsByQuery("goku");

    console.log(gifs);
    expect(gifs.length).toBe(0);
    expect(consoleErrorSpy).toHaveBeenCalled();
    expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.anything());
  });
});
