"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastSearchedQuery = useRef<string>("");

  // Debounced search - triggers 500ms after user stops typing
  useEffect(() => {
    // Clear any existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Only search if query is different from last searched query
    const trimmedQuery = query.trim();
    if (trimmedQuery && trimmedQuery !== lastSearchedQuery.current) {
      debounceTimerRef.current = setTimeout(() => {
        lastSearchedQuery.current = trimmedQuery;
        onSearch(trimmedQuery);
      }, 500);
    }

    // Cleanup on unmount or when query changes
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query, onSearch]);

  const handleSearch = () => {
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      // Clear debounce timer since we're searching immediately
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      lastSearchedQuery.current = trimmedQuery;
      onSearch(trimmedQuery);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search for GIFs..."
          className="search-input"
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading || !query.trim()}
          className="search-button"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
