"use client";

import { Gif } from "@/types/gif";
import GifCard from "./GifCard";

interface GifGridProps {
  gifs: Gif[];
  onGifClick: (gif: Gif) => void;
}

export default function GifGrid({ gifs, onGifClick }: GifGridProps) {
  return (
    <div className="gif-grid">
      {gifs.map((gif) => (
        <GifCard key={gif.id} gif={gif} onClick={onGifClick} />
      ))}
    </div>
  );
}
