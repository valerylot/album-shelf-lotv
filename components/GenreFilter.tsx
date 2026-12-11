interface GenreFilterProps{
    selectedGenre: string;
    setSelectedGenre: (value: string) => void;
}

const GenreFilter = ({selectedGenre, setSelectedGenre}: GenreFilterProps) => {
    return (
        <div className="flex gap-5 justify-center py-5">
            <button 
                onClick={() => setSelectedGenre("All")}
                className={`border-2 border-sky-500 rounded-sm p-2 w-20 ${selectedGenre === "All" ? "bg-sky-700 text-white" : "bg-white"}`}>
                All
            </button>
            <button 
                onClick={() => setSelectedGenre("Country")}
                className={`border-2 border-sky-500 rounded-sm p-2 w-20 ${selectedGenre === "Country" ? "bg-sky-700 text-white" : "bg-white"}`}>
                Country
            </button>
            <button
                onClick={() => setSelectedGenre("Hip Hop")}
                className={`border-2 border-sky-500 rounded-sm p-2 w-20 ${selectedGenre === "Hip Hop" ? "bg-sky-700 text-white" : "bg-white"}`}>
                Hip Hop
            </button>
            <button 
                onClick={() => setSelectedGenre("R&B")}
                className={`border-2 border-sky-500 rounded-sm p-2 w-20 ${selectedGenre === "R&B" ? "bg-sky-700 text-white" : "bg-white"}`}>
                R&B
            </button>
            <button 
                onClick={() => setSelectedGenre("Reggaeton")}
                className={`border-2 border-sky-500 rounded-sm p-2 w-25 ${selectedGenre === "Reggaeton" ? "bg-sky-700 text-white" : "bg-white"}`}>
                Reggaeton
            </button>
        </div>
    )
}

export default GenreFilter