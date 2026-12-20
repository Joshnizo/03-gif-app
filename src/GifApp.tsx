import PreviousSearches from "./gifs/components/PreviousSearches";
import SearchBar from "./shared/components/SearchBar";
import { mockGifs } from "./mock-data/gifs.mock";
import { CustomHeader } from "./shared/components/customHeader";
import { GifList } from "./gifs/components/GifList";
import { useState } from "react";

export const GifApp = () => {
  const [previousTerms, setPreviousTerms] = useState(["dragon ball z"]);

  const handleTermClick = (term: string) => {
    console.log({ term });
  };

  const handleSearch = (query: string) => {
    query = query.trim().toLocaleLowerCase();

    if (query.length === 0) return;
    /* if (previousTerms.find((term) => term === query)) return; */
    if (previousTerms.includes(query)) return;
    /* if (previousTerms.length <= 8) {return;} else {setPreviousTerms((prev) => [...prev, query]);}*/
    setPreviousTerms((prev) => [query, ...prev].slice(0,8))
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
      <GifList gifs={mockGifs} />
    </>
  );
};
