import PreviousSearches from "./gifs/components/PreviousSearches"
import SearchBar from "./shared/components/SearchBar"
import { mockGifs } from "./mock-data/gifs.mock"
import { CustomHeader } from "./shared/components/customHeader"
import { GifList } from "./gifs/components/GifList"


export const GifApp = () => {
    return (
        <>
            {/* Header */}
            <CustomHeader title="Buscador de GIFs" description="Descubre y comparte el GIF perfecto" />

            {/* Search */}
            <SearchBar placeholder="Busca lo que quieras" />
            {/* Busquedas previas */}
            <PreviousSearches searches={['Goku', 'Dragon Ball']} />

            {/* GIFs */}
            <GifList  gifs={mockGifs}/>
        </>
    )
}
 