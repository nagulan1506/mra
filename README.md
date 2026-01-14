# Movie Review Application

A modern movie review application built with React JS that allows users to search, filter, and rate movies with a beautiful, responsive UI.

## Features

- 🎬 **Movie Listings**: Browse a collection of movies with essential details (title, poster, year, genre)
- 🔍 **Search**: Search movies by title in real-time
- 🎯 **Filtering**: Filter movies by genre, year, or minimum rating
- 📱 **Responsive Design**: Beautiful, mobile-friendly layout using TailwindCSS
- ⭐ **Star Ratings**: Rate movies using an interactive 1-5 star rating system
- 📄 **Movie Details**: View detailed information including description, cast, and director
- 💫 **Smooth UX**: Hover effects, transitions, and intuitive interactions

## Tech Stack

- **React JS** - UI library
- **TailwindCSS** - Styling framework
- **React Hooks** - State management (useState, useMemo, useEffect)
- **OMDB API** - Real-time movie data from Open Movie Database

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
movie-review-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── MovieCard.js       # Movie card component
│   │   ├── MovieDetails.js    # Movie details modal
│   │   ├── SearchBar.js       # Search input component
│   │   ├── FilterBar.js       # Filter controls
│   │   └── StarRating.js      # Star rating component
│   ├── services/
│   │   └── omdbApi.js         # OMDB API integration
│   ├── data/
│   │   └── mockMovies.js      # Mock movie data (backup)
│   ├── App.js                 # Main app component
│   ├── index.js               # Entry point
│   └── index.css              # Global styles
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Usage

1. **Browse Movies**: The app loads popular movies on startup. Scroll through the movie grid to see all available movies
2. **Search**: Type in the search bar to find movies by title (searches OMDB API in real-time with 500ms debounce)
3. **Filter**: Use the filter dropdowns to narrow down by genre, year, or rating
4. **View Details**: Click on any movie card to see detailed information including plot, cast, director, and more
5. **Rate Movies**: Click on stars in the movie details modal to rate movies (1-5 stars). Your ratings are saved during the session

## API Integration

This app uses the **OMDB API** (Open Movie Database) to fetch real-time movie data.

- **API Key**: Configured in `src/services/omdbApi.js`
- **Search**: Real-time movie search with debouncing
- **Details**: Full movie information including IMDB ratings, cast, plot, and more
- **Rating Conversion**: IMDB ratings (out of 10) are automatically converted to 5-star ratings

To use your own API key:
1. Get a free API key from [OMDB API](http://www.omdbapi.com/apikey.aspx)
2. Update the `API_KEY` constant in `src/services/omdbApi.js`

## Features in Detail

### Search Functionality
- Real-time search with 500ms debounce to reduce API calls
- Searches OMDB API for movie titles
- Automatically loads popular movies when search is cleared
- Shows loading state during API requests

### Filtering
- **Genre Filter**: Filter by movie genre (Action, Drama, Sci-Fi, etc.)
- **Year Filter**: Filter by release year
- **Rating Filter**: Show only movies above a certain rating threshold

### Rating System
- Interactive star rating (1-5 stars)
- Visual feedback on hover
- User ratings are saved and displayed
- Average ratings shown for each movie

### Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size
- Touch-friendly interactions

## Customization

- Update API key in `src/services/omdbApi.js` to use your own OMDB API key
- Modify `getPopularMovies()` function to change initial movie suggestions
- Update colors in `tailwind.config.js` to match your brand
- Customize components in `src/components/` to change UI/UX

## License

This project is open source and available for educational purposes.

