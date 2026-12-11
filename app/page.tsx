import AlbumList from "@/components/AlbumList";
import Image from "next/image";

export default function Home() {
  return (
   <main>
    <h1 className="text-4xl font-bold text-sky-800 text-center py-10">Val's Album Shelf</h1>
    <AlbumList />
   </main>
  );
}
