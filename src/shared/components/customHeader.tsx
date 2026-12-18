interface CustomHeaderProps {
    title: string,
    description?: string,
}

export const CustomHeader = ({ title, description }: CustomHeaderProps) => {
    return (
        <div className="content-center">
            <h1>{title}</h1>
            {description && (
                <p>Descubre y comparte el Gif perfecto</p>
            )}
        </div>
    )
}
