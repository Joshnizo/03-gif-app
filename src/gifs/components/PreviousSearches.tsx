import type { FC } from "react"

interface Props {
    searches: string[]
    onClickLabel: (term:string) => void;
}

const PreviousSearches: FC<Props> = ({searches, onClickLabel}) => {
    return (
        <div className="previous-searches">
            <h2>busquedas previas</h2>
            <ul className="previous-searches-list">
                {searches.map((term) => (
                    <li key={term} onClick={() => onClickLabel(term)}>{term}</li>
                ))}
            </ul>
        </div>
    )
}

export default PreviousSearches