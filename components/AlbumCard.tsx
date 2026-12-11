import Image from "next/image";

interface AlbumCardProps{
    title: string;
    artist: string;
    genre: string;
    image: string;
}

const AlbumCard = ({ title, artist, genre, image }: AlbumCardProps) => {
  return (
        <li className="border-3 border-sky-700 flex flex-col p-5 rounded-lg">
            <Image
                src={image}
                alt={`${title} album cover`}
                width={300}
                height={300}
                className="h-50 w-50 rounded-lg"
            />
            <p><span className="font-semibold">Album: </span>{title}</p>
            <p><span className="font-semibold">Artist: </span>{artist}</p>
            <p><span className="font-semibold">Genre: </span>{genre}</p>
        </li>
  )
}

export default AlbumCard