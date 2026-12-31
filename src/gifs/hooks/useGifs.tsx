 import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gif.interface";
import { getGifsByQuery } from "../actions/get-gif-by-query.actions";
//para insertar en memoria los gifs se toma el valor del query y a ese === query se insertan los gifs a esta variable
//cuando el componente cambia de estado mediante una funcion dispatcher como el "useState", entonces todo el código se vuelve a ejecutar de arriba hacia abajo

//se comento, porque aprendi a usar el usRef para no causar Re-Render
//const gifCache: Record<string, Gif[]> = {};

export const useGifs = () => {
  //muy importante es especificar el tipado de cada estado
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  //crea un espacio en memoria no causa renders y mantiene el estado a lo largo de varios reRenders
  const gifCache = useRef<Record<string, Gif[]>>({});

  const handleTermClick = async (term: string) => {
    //para usar el useRef 'gifCache' se usa el curren que es el valor que se encuentra actualmente en el cache y se apunta al termino 
    if (gifCache.current[term] ) {
      setGifs(gifCache.current[term]);
      return;
    }
    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
    gifCache.current[term] = gifs; 
  };
  const handleSearch = async (query: string) => {
    query = query.trim().toLocaleLowerCase();

    if (query.length === 0) return;
    /* if (previousTerms.find((term) => term === query)) return; */
    if (previousTerms.includes(query)) return;
    /* if (previousTerms.length <= 8) {return;} else {setPreviousTerms((prev) => [...prev, query]);}*/
    setPreviousTerms((prev) => [query, ...prev].slice(0, 8));
    const gifs = await getGifsByQuery(query);
    setGifs(gifs);

    //En la posicion del arreglo de ese query, se insertan los GIF
    gifCache.current[query] = gifs;
    /* console.log(gifCache) */
  };
  return {
    //properties
    gifs,
    previousTerms,

    //methods
    handleTermClick,
    handleSearch,
  };
};
