import React, { useState, useMemo, useEffect, useRef } from 'react';
import { searchMovies, getPopularMovies } from './services/omdbApi';
import MovieCard from './components/MovieCard';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import MovieDetails from './components/MovieDetails';

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userRatings, setUserRatings] = useState({}); // Store user ratings separately
  const searchTimeoutRef = useRef(null);

  // Get unique genres from current movies
  const genres = useMemo(() => {
    const genreSet = new Set();
    movies.forEach(movie => {
      if (movie.genre) genreSet.add(movie.genre);
    });
    return Array.from(genreSet).sort();
  }, [movies]);

  // Get unique years from current movies
  const years = useMemo(() => {
    const yearSet = new Set();
    movies.forEach(movie => {
      if (movie.year) yearSet.add(movie.year);
    });
    return Array.from(yearSet).sort((a, b) => b - a);
  }, [movies]);

  // Get unique languages from current movies
  const languages = useMemo(() => {
    const languageSet = new Set();
    movies.forEach(movie => {
      if (movie.language && movie.language !== 'Unknown') {
        languageSet.add(movie.language);
      }
    });
    return Array.from(languageSet).sort();
  }, [movies]);

  // Load popular movies on initial mount
  useEffect(() => {
    const loadPopularMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        setError('Failed to load movies. Please try again later.');
        console.error('Error loading popular movies:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  // Search movies when searchTerm changes (with debounce)
  useEffect(() => {
    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // If search term is empty, load popular movies
    if (searchTerm.trim() === '') {
      const loadPopularMovies = async () => {
        setLoading(true);
        setError(null);
        try {
          const popularMovies = await getPopularMovies();
          setMovies(popularMovies);
        } catch (err) {
          setError('Failed to load movies. Please try again later.');
          console.error('Error loading popular movies:', err);
        } finally {
          setLoading(false);
        }
      };
      loadPopularMovies();
      return;
    }

    // Debounce search
    setLoading(true);
    searchTimeoutRef.current = setTimeout(async () => {
      setError(null);
      try {
        const searchResults = await searchMovies(searchTerm);
        setMovies(searchResults);
      } catch (err) {
        setError('Failed to search movies. Please try again.');
        console.error('Error searching movies:', err);
      } finally {
        setLoading(false);
      }
    }, 500); // 500ms debounce

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchTerm]);

  // Merge user ratings with movies
  const moviesWithRatings = useMemo(() => {
    return movies.map(movie => ({
      ...movie,
      userRating: userRatings[movie.id] || movie.userRating || 0
    }));
  }, [movies, userRatings]);

  // Filter movies based on filters (search is handled by API)
  const filteredMovies = useMemo(() => {
    return moviesWithRatings.filter((movie) => {
      const matchesGenre = !selectedGenre || movie.genre === selectedGenre;
      
      const matchesYear = !selectedYear || movie.year === parseInt(selectedYear);
      
      const matchesRating = !selectedRating || movie.rating >= parseFloat(selectedRating);

      const matchesLanguage = !selectedLanguage || 
        (movie.language && movie.language === selectedLanguage) ||
        (movie.languages && movie.languages.includes(selectedLanguage));

      return matchesGenre && matchesYear && matchesRating && matchesLanguage;
    });
  }, [moviesWithRatings, selectedGenre, selectedYear, selectedRating, selectedLanguage]);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseDetails = () => {
    setSelectedMovie(null);
  };

  const handleRatingChange = (movieId, rating) => {
    // Store user rating
    setUserRatings(prev => ({
      ...prev,
      [movieId]: rating
    }));
    
    // Update selected movie if it's the one being rated
    if (selectedMovie && selectedMovie.id === movieId) {
      setSelectedMovie({ ...selectedMovie, userRating: rating });
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedGenre('');
    setSelectedYear('');
    setSelectedRating('');
    setSelectedLanguage('');
  };

  const hasActiveFilters = searchTerm || selectedGenre || selectedYear || selectedRating || selectedLanguage;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center mb-2">
            🎬 Movie Review App
          </h1>
          <p className="text-center text-primary-100">
            Discover, search, and rate your favorite movies
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        {/* Filter Bar */}
        <FilterBar
          genres={genres}
          years={years}
          languages={languages}
          selectedGenre={selectedGenre}
          selectedYear={selectedYear}
          selectedRating={selectedRating}
          selectedLanguage={selectedLanguage}
          onGenreChange={setSelectedGenre}
          onYearChange={setSelectedYear}
          onRatingChange={setSelectedRating}
          onLanguageChange={setSelectedLanguage}
        />

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <div className="mb-6 text-center">
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
            <p className="text-gray-600">Loading movies...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Results Count */}
        {!loading && (
          <div className="mb-4">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredMovies.length}</span>{' '}
              {filteredMovies.length === 1 ? 'movie' : 'movies'}
              {hasActiveFilters && ' (filtered)'}
            </p>
          </div>
        )}

        {/* Movie Grid */}
        {!loading && filteredMovies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={handleMovieClick}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredMovies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎭</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {searchTerm ? 'No movies found' : 'Start searching for movies!'}
            </h2>
            <p className="text-gray-600 mb-4">
              {searchTerm 
                ? 'Try adjusting your search or filters'
                : 'Enter a movie title in the search bar above to get started'}
            </p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </main>

      {/* Movie Details Modal */}
      {selectedMovie && (
        <MovieDetails
          movie={{
            ...selectedMovie,
            userRating: userRatings[selectedMovie.id] || selectedMovie.userRating || 0
          }}
          onClose={handleCloseDetails}
          onRatingChange={handleRatingChange}
        />
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 Movie Review App. Built with React & TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

