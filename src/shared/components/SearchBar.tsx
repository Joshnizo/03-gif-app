import { useState } from "react";

interface SearchBarProps {
    placeholder: string,
    onQuery: (query: string) => void;
}

const SearchBar = ({ placeholder = 'Buscar ', onQuery }: SearchBarProps) => {

    const [query, setQuery] = useState('');

    const handleSearch = () => {
        onQuery(query)
        setQuery('')
    };

    const hanldeKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSearch()
        }
    }

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={hanldeKeyDown}
            />
            <button onClick={handleSearch}>Buscar</button>
        </div>
    )
}

export default SearchBar