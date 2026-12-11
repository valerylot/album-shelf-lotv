interface GenreFilterProps{
    selectedGenre: string;
    setSelectedGenre: (value: string) => void;
}

const GenreFilter = ({selectedGenre, setSelectedGenre}: GenreFilterProps) => {
    return (
        <div className="flex gap-5 justify-center py-5">
            <button className="border-2 border-sky-500 rounded-sm p-2 w-20" onClick={() => setSelectedGenre("All")}>
                All
            </button>
            <button className="border-2 border-sky-500 rounded-sm p-2 w-20" onClick={() => setSelectedGenre("Country")}>
                Country
            </button>
            <button className="border-2 border-sky-500 rounded-sm p-2 w-20" onClick={() => setSelectedGenre("Hip Hop")}>
                Hip Hop
            </button>
            <button className="border-2 border-sky-500 rounded-sm p-2 w-20" onClick={() => setSelectedGenre("R&B")}>
                R&B
            </button>
        </div>
    )
}

export default GenreFilter