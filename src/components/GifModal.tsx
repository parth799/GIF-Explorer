"use client";

import { Gif } from "@/types/gif";
import Image from "next/image";
import { useEffect, useCallback } from "react";

interface GifModalProps {
  gif: Gif;
  onClose: () => void;
}

export default function GifModal({ gif, onClose }: GifModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [handleKeyDown]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <div className="modal-image-wrapper">
          <Image
            src={gif.images.original.url}
            alt={gif.title || "GIF"}
            fill
            sizes="90vw"
            className="modal-image"
            unoptimized
            priority
          />
        </div>
        <div className="modal-info">
          <h2 className="modal-title">{gif.title || "Untitled GIF"}</h2>
          {gif.username && (
            <p className="modal-username">by @{gif.username}</p>
          )}
        </div>
      </div>
    </div>
  );
}
