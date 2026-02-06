"use client";

import { useState, useEffect } from "react";
import { Gif } from "@/types/gif";
import { searchGifs, getTrendingGifs } from "@/services/gifService";
import SearchBar from "@/components/SearchBar";
import GifGrid from "@/components/GifGrid";
import GifModal from "@/components/GifModal";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";

export default function Home() {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGif, setSelectedGif] = useState<Gif | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    loadTrendingGifs();
  }, []);

  const loadTrendingGifs = async () => {
    setIsLoading(true);
    try {
      const response = await getTrendingGifs(25);
      setGifs(response.data);
    } catch (error) {
      console.error("Error loading trending GIFs:", error);
      setGifs([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setHasSearched(true);
    setIsLoading(true);
    try {
      const response = await searchGifs(query, 25);
      setGifs(response.data);
    } catch (error) {
      console.error("Error searching GIFs:", error);
      setGifs([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGifClick = (gif: Gif) => {
    setSelectedGif(gif);
  };

  const handleCloseModal = () => {
    setSelectedGif(null);
  };

  return (
    <main className="main-container">
      <header className="header">
        <h1 className="title">
          <span className="title-gradient">GIF Explorer</span>
        </h1>
        <p className="subtitle">
          Discover and explore amazing GIFs from around the web
        </p>
      </header>

      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      <section className="content-section">
        <h2 className="section-title">
          {hasSearched
            ? `Results for "${searchQuery}"`
            : "Trending GIFs"}
        </h2>

        {isLoading ? (
          <LoadingSpinner />
        ) : gifs.length === 0 ? (
          <EmptyState />
        ) : (
          <GifGrid gifs={gifs} onGifClick={handleGifClick} />
        )}
      </section>

      {selectedGif && (
        <GifModal gif={selectedGif} onClose={handleCloseModal} />
      )}
    </main>
  );
}
