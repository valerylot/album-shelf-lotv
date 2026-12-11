interface AlbumCardProps{
    title: string;
    artist: string;
    genre: string;
}

const AlbumCard = ({ title, artist, genre }: AlbumCardProps) => {
  return (
        <li className="border-3 border-sky-700 flex flex-col p-5 rounded-lg">
            <p><span className="font-semibold">Album: </span>{title}</p>
            <p><span className="font-semibold">Artist: </span>{artist}</p>
            <p><span className="font-semibold">Genre: </span>{genre}</p>
        </li>
  )
}

export default AlbumCard