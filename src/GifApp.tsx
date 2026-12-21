import PreviousSearches from "./gifs/components/PreviousSearches";
import SearchBar from "./shared/components/SearchBar";
import { CustomHeader } from "./shared/components/customHeader";
import { GifList } from "./gifs/components/GifList";
import { useState } from "react";
import { getGifsByQuery } from "./gifs/actions/get-gif-by-query.actions";
import type { Gif } from "./gifs/interfaces/gif.interface";

export const GifApp = () => {
  //muy importante es especificar el tipado de cada estado 
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const handleTermClick = (term: string) => {
    console.log({ term });
  };

  const handleSearch = async (query: string) => {
    query = query.trim().toLocaleLowerCase();

    if (query.length === 0) return;
    /* if (previousTerms.find((term) => term === query)) return; */
    if (previousTerms.includes(query)) return;
    /* if (previousTerms.length <= 8) {return;} else {setPreviousTerms((prev) => [...prev, query]);}*/
    setPreviousTerms((prev) => [query, ...prev].slice(0,8))

    const gifs = await getGifsByQuery(query);

    setGifs(gifs)

  };

  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de GIFs"
        description="Descubre y comparte el GIF perfecto"
      />

      {/* Search */}
      <SearchBar placeholder="Busca lo que quieras" onQuery={handleSearch} />
      {/* Busquedas previas */}
      <PreviousSearches
        searches={previousTerms}
        onClickLabel={handleTermClick}
      />

      {/* GIFs */}
      <GifList gifs={gifs} />
    </>
  );
};
