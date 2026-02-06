"use client";

import { Gif } from "@/types/gif";
import Image from "next/image";

interface GifCardProps {
  gif: Gif;
  onClick: (gif: Gif) => void;
}

export default function GifCard({ gif, onClick }: GifCardProps) {
  return (
    <div className="gif-card" onClick={() => onClick(gif)}>
      <div className="gif-image-wrapper">
        <Image
          src={gif.images.fixed_height.url}
          alt={gif.title || "GIF"}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="gif-image"
          unoptimized
        />
      </div>
      <div className="gif-overlay">
        <p className="gif-title">{gif.title || "Untitled"}</p>
      </div>
    </div>
  );
}
