import PreviousSearches from "./gifs/components/PreviousSearches";
import SearchBar from "./shared/components/SearchBar";
import { CustomHeader } from "./shared/components/customHeader";
import { GifList } from "./gifs/components/GifList";
import { useGifs } from "./gifs/hooks/useGifs";

export const GifApp = () => {
  const { gifs, previousTerms, handleSearch, handleTermClick } = useGifs();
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
