# GIF Explorer

A lightweight web application for searching and browsing GIFs, built with Next.js, React, and TypeScript.

## Features

- **Search GIFs**: Type a keyword and press Enter or click the search button to find GIFs
- **Trending GIFs**: View trending GIFs on the homepage
- **Grid Layout**: Responsive grid display of GIF results
- **Detail View**: Click any GIF to view a larger version in a modal
- **Loading States**: Visual feedback while fetching results
- **Empty State**: Friendly message when no results are found
- **Keyboard Navigation**: Press Escape to close the modal

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **API**: Giphy API
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/parth799/GIF-Explorer.git
   cd gif-explorer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── EmptyState.tsx   # No results component
│   ├── GifCard.tsx      # Individual GIF card
│   ├── GifGrid.tsx      # Grid layout for GIFs
│   ├── GifModal.tsx     # Modal for GIF detail view
│   ├── LoadingSpinner.tsx # Loading indicator
│   └── SearchBar.tsx    # Search input component
├── lib/
│   └── config.ts        # API configuration
├── services/
│   └── gifService.ts    # Giphy API service
└── types/
    └── gif.ts           # TypeScript interfaces
```

## API Configuration

The app uses the Giphy API with a public beta key. For production use, replace the API key in `src/lib/config.ts` with your own key from [Giphy Developers](https://developers.giphy.com/).