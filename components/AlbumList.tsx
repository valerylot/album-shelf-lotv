"use client";

import { getAlbums } from "@/lib/album";
import { useState } from "react";
import AlbumCard from "./AlbumCard";
import GenreFilter from "./GenreFilter";


const AlbumList = () => {

    const [selectedGenre, setSelectedGenre] = useState("All");

    const filteredAlbums = selectedGenre === "All" ? getAlbums : getAlbums.filter((album) => album.genre === selectedGenre);


  return (
    <div>
        <GenreFilter selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre}/>

        <p className="text-center py-5">
            Currently viewing {filteredAlbums.length} of {getAlbums.length} albums
        </p>

        <ul className="grid grid-cols-2 w-130 gap-5 mx-auto py-5">
            {
                filteredAlbums.map((album) => (
                    <AlbumCard key={album.title} title={album.title} artist={album.artist} genre={album.genre} image={album.image} />
                ))
            }
        </ul>

    </div>
  )
}

export default AlbumList