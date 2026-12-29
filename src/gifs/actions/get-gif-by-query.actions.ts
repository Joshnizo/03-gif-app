/* Axios es un cliente bastante poderoso permite hacer interceptores y muhca gente lo utiliza actualmente */

import type { GiphyResponse } from "../interfaces/giphy.response";
import type { Gif } from "../interfaces/gif.interface.ts";
import { giphyApi } from "../api/giphy.api.ts";

export const getGifsByQuery = async (query: string): Promise<Gif[]> => {
  try {
    if (query.trim().length === 0) {
      return [];
    }
    // A Diferencia del fetch que tengo que poner la variable concatenada, axios pide la URL corta y luego en un objeto de parametros y ademas es que podemos asignarle una interfaz para que tenga un tipado y indicar como luce la data
    const response = await giphyApi<GiphyResponse>("/search", {
      params: {
        q: query,
        limit: 10,
      },
    });
    /*     fetch(`https://api.giphy.com/v1/gifs/search?api_key=9xYIznXqjqAf4k0o36pC0LtYKeYRQcJn&q=${query}&limit=10&lang=es`) */

    /* console.log(response.data) */
    return response.data.data.map((gif) => ({
      id: gif.id,
      title: gif.title,
      url: gif.images.original.url,
      width: Number(gif.images.original.width),
      height: Number(gif.images.original.height),
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
};
