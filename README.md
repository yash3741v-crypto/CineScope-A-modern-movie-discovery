# CineScope — Movie Discovery Platform

A modern, responsive movie discovery web application built with **React**, **Vite**, **Tailwind CSS**, **React Router DOM**, **Axios**, and **The Movie Database (TMDB) API**.

Designed with a sleek dark obsidian interface, electric purple & blue accents, persistent LocalStorage watchlists, debounced search, dynamic filtering, cast profiles, trailer modals, and full error/loading state handling.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Environment Setup](#environment-setup)
- [How to Obtain a TMDB API Key](#how-to-obtain-a-tmdb-api-key)
- [Running Locally](#running-locally)
- [Folder Structure](#folder-structure)
- [API Endpoints Used](#api-endpoints-used)
- [Security Notes](#security-notes)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Project Overview

**CineScope** lets movie lovers explore trending, popular, top-rated, and upcoming releases in real time using live data from TMDB. Users can browse movies by genre, release year, and rating; search instantly with debouncing; view detailed film pages with trailers, cast, and recommendations; and manage a persistent personal watchlist saved in LocalStorage.

---

## Features

- **Home Discovery Showcase**
  - Auto-rotating cinematic hero banner (configurable in Preferences)
  - Horizontal carousels for **Trending**, **Popular**, **Top Rated**, and **Upcoming** movies
  - Curated **Explore by Genre** grid (Action, Adventure, Comedy, Drama, Horror, Romance, Thriller, Science Fiction)
- **Catalog Browsing (`/movies`)**
  - Responsive grid with comfortable/compact density toggle
  - Filter by **Genre**, **Release Year**, and **Minimum Rating**
  - Sort by **Popularity**, **Rating**, **Release Date**, and **Box Office Revenue**
  - Full URL-synced query parameters and pagination
- **Movie Details (`/movie/:id`)**
  - Cinematic backdrop, poster, tagline, overview, rating, vote count, release date, runtime, language, budget, revenue, and production companies
  - Embedded **Official YouTube Trailer Modal** with keyboard (`Escape`) dismissal
  - **Top Billed Cast** carousel
  - **Recommended** and **Similar Movies** carousels
  - Add / Remove Watchlist toggle and Back to Movies navigation
- **Instant Search (`/search`)**
  - Debounced search requests (`400ms`) with request cancellation via `AbortController`
  - Optional release year filter, suggested search chips, clear button, loading skeletons, error recovery, and empty state
- **Personal Watchlist (`/watchlist`)**
  - Duplicate-free persistence via **LocalStorage** & cross-tab sync
  - Sort saved movies by Recently Added, Highest Rated, Newest Release, or Title (A–Z)
  - One-click remove and guarded Clear All confirmation
- **Genre Explorer (`/genres` & `/genres/:genreId`)**
  - Browse every official TMDB movie genre with interactive cards and quick pill switcher
  - Dedicated sorting, year filter, rating filter, and pagination per genre
- **Persistent User Preferences**
  - Switch Accent Theme (`Electric Purple`, `Ocean Blue`, `Neon Rose`)
  - Switch Card Density (`Comfortable` / `Compact`)
  - Choose TMDB response language (`en-US`, `hi-IN`, `es-ES`, `fr-FR`, `ja-JP`)
  - Toggle Hero Auto-Rotation and Adult Content filter

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, JavaScript (ES6+) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), custom CSS variables |
| **Routing** | React Router DOM v7 |
| **HTTP Client** | Axios (interceptors, timeouts, cancellation) |
| **State Management** | React Context API + custom `useLocalStorage` & `useDebounce` hooks |
| **Icons** | Lucide React |
| **Data Source** | The Movie Database (TMDB) REST API v3 |
| **Storage** | Browser `localStorage` |

---

## Screenshots

> Add screenshots of your running CineScope instance after adding your TMDB API key:
>
> - `docs/screenshots/home.png` — Home Page & Hero Banner
> - `docs/screenshots/movies.png` — Movies Catalog with Filters
> - `docs/screenshots/details.png` — Movie Details & Cast Section
> - `docs/screenshots/watchlist.png` — Personal Watchlist

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` (tested on `v24.x`)
- **npm** `v9+`
- A free **TMDB API Key**

### Installation

```bash
git clone https://github.com/your-username/cinescope.git
cd cinescope
npm install
```

---

## Environment Setup

1. Copy `.env.example` to `.env` in the project root:

   ```bash
   cp .env.example .env
   ```

   *(On Windows PowerShell: `Copy-Item .env.example .env`)*

2. Open `.env` and add your TMDB v3 API key:

   ```env
   VITE_TMDB_API_KEY=your_api_key_here
   ```

   *(Alternatively, you may provide a v4 Read Access Token via `VITE_TMDB_READ_TOKEN`.)*

3. Never commit your `.env` file. It is already listed in `.gitignore`.

---

## How to Obtain a TMDB API Key

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup).
2. Navigate to **Settings → API**: [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api).
3. Request a **Developer** API key and accept the terms of use.
4. Copy the **API Key (v3 auth)** value into your local `.env` file as `VITE_TMDB_API_KEY`.

---

## Running Locally

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal (by default `http://localhost:5173`).

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Folder Structure

```text
cinescope/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ApiKeyNotice.jsx
│   │   ├── CastSection.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Footer.jsx
│   │   ├── GenreCard.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieCarousel.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── MovieGrid.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   ├── RatingBadge.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SkeletonCard.jsx
│   │   ├── Toast.jsx
│   │   ├── TrailerModal.jsx
│   │   └── WatchlistButton.jsx
│   ├── context/
│   │   └── WatchlistContext.jsx
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   ├── Genres.jsx
│   │   ├── Home.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Movies.jsx
│   │   ├── NotFound.jsx
│   │   ├── Search.jsx
│   │   └── Watchlist.jsx
│   ├── services/
│   │   └── tmdb.js
│   ├── utils/
│   │   └── helpers.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## API Endpoints Used

Official TMDB API Documentation: [https://developer.themoviedb.org/docs](https://developer.themoviedb.org/docs)

| Endpoint | Purpose |
| --- | --- |
| `/trending/movie/week` | Hero banner & Trending carousel |
| `/movie/popular` | Popular movies carousel |
| `/movie/top_rated` | Top rated movies carousel |
| `/movie/upcoming` | Upcoming releases carousel |
| `/search/movie` | Live debounced movie search |
| `/genre/movie/list` | Genre directory & filter dropdown |
| `/discover/movie` | Multi-filter catalog & genre pages |
| `/movie/{movie_id}` | Full movie metadata |
| `/movie/{movie_id}/credits` | Cast & crew (directors, writers) |
| `/movie/{movie_id}/videos` | Official YouTube trailers |
| `/movie/{movie_id}/similar` | Similar movies carousel |
| `/movie/{movie_id}/recommendations` | Recommended movies carousel |

---

## Security Notes

- API credentials are loaded strictly via Vite environment variables (`import.meta.env.VITE_TMDB_API_KEY`) and are never hardcoded into source files.
- **Important:** Any environment variable prefixed with `VITE_` is embedded into the client-side JavaScript bundle and is visible in the browser's network inspector. For production deployments requiring strict credential protection, rate-limiting, or caching, route TMDB requests through a lightweight backend proxy (e.g., Node/Express, Cloudflare Workers, or Vercel Serverless Functions).

---

## Future Improvements

- User authentication with cloud-synced watchlists and custom collections (e.g., *Favorites*, *Watched*)
- Actor/director profile pages via `/person/{person_id}`
- TV series discovery toggle alongside movies
- Infinite scroll / Load More option in addition to page navigation
- Unit and integration tests with Vitest & React Testing Library
- Backend proxy service for API key protection and response caching

---

## Attribution

This product uses the [TMDB API](https://www.themoviedb.org/) but is not endorsed or certified by TMDB.

## Author

Built by **Yash Patel** as a Web Development final-year & internship portfolio project.
