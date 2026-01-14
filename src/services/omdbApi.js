const API_KEY = '420d9b07';
const BASE_URL = 'https://www.omdbapi.com/';

// Transform OMDB movie data to our app format
const transformMovie = (omdbMovie, userRating = 0) => {
  // Convert IMDB rating (out of 10) to 5-star rating
  const imdbRating = parseFloat(omdbMovie.imdbRating) || 0;
  const rating = imdbRating > 0 ? (imdbRating / 2).toFixed(1) : 0;
  
  // Parse genre (OMDB returns comma-separated string)
  const genres = omdbMovie.Genre ? omdbMovie.Genre.split(',').map(g => g.trim()) : [];
  const primaryGenre = genres[0] || 'Unknown';
  
  // Parse actors
  const cast = omdbMovie.Actors ? omdbMovie.Actors.split(',').map(a => a.trim()) : [];
  
  // Parse year (handle "2008–2009" format)
  const year = omdbMovie.Year ? parseInt(omdbMovie.Year.split('–')[0]) : null;
  
  // Parse language (OMDB returns comma-separated string)
  const languages = omdbMovie.Language ? omdbMovie.Language.split(',').map(l => l.trim()) : [];
  const primaryLanguage = languages[0] || 'Unknown';
  
  return {
    id: omdbMovie.imdbID,
    title: omdbMovie.Title || 'Unknown Title',
    year: year || null,
    genre: primaryGenre,
    language: primaryLanguage,
    languages: languages,
    poster: omdbMovie.Poster && omdbMovie.Poster !== 'N/A' 
      ? omdbMovie.Poster 
      : 'https://via.placeholder.com/300x450?text=No+Image',
    description: omdbMovie.Plot && omdbMovie.Plot !== 'N/A' 
      ? omdbMovie.Plot 
      : 'No description available.',
    cast: cast,
    director: omdbMovie.Director && omdbMovie.Director !== 'N/A' 
      ? omdbMovie.Director 
      : 'Unknown',
    rating: parseFloat(rating),
    userRating: userRating,
    imdbID: omdbMovie.imdbID,
    runtime: omdbMovie.Runtime && omdbMovie.Runtime !== 'N/A' ? omdbMovie.Runtime : null,
    rated: omdbMovie.Rated && omdbMovie.Rated !== 'N/A' ? omdbMovie.Rated : null,
    country: omdbMovie.Country && omdbMovie.Country !== 'N/A' ? omdbMovie.Country : null,
  };
};

// Search movies by title
export const searchMovies = async (searchTerm) => {
  if (!searchTerm || searchTerm.trim() === '') {
    return [];
  }

  try {
    const response = await fetch(
      `${BASE_URL}?s=${encodeURIComponent(searchTerm)}&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Response === 'False') {
      console.error('OMDB API Error:', data.Error);
      return [];
    }
    
    if (data.Search && data.Search.length > 0) {
      // Fetch detailed info for each movie
      const detailedMovies = await Promise.all(
        data.Search.slice(0, 20).map(async (movie) => {
          try {
            const detailResponse = await fetch(
              `${BASE_URL}?i=${movie.imdbID}&apikey=${API_KEY}`
            );
            const detailData = await detailResponse.json();
            if (detailData.Response === 'True') {
              return transformMovie(detailData);
            }
            return null;
          } catch (error) {
            console.error(`Error fetching details for ${movie.imdbID}:`, error);
            // Return basic info if detail fetch fails
            return transformMovie(movie);
          }
        })
      );
      
      return detailedMovies.filter(movie => movie !== null);
    }
    
    return [];
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

// Get movie details by IMDB ID
export const getMovieDetails = async (imdbID) => {
  try {
    const response = await fetch(
      `${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Response === 'False') {
      console.error('OMDB API Error:', data.Error);
      return null;
    }
    
    return transformMovie(data);
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Get popular movies from all languages (using diverse search terms)
export const getPopularMovies = async () => {
  // Popular movies from different languages and regions
  const popularTerms = [
    // English/Hollywood
    'batman', 'inception', 'matrix', 'avengers', 'titanic',
    'godfather', 'pulp fiction', 'forrest gump', 'interstellar', 'shawshank',
    // Bollywood (Hindi)
    'dangal', '3 idiots', 'lagaan', 'taare zameen par', 'bahubali',
    // South Indian (Tamil, Telugu, Malayalam, Kannada)
    'rrr', 'kgf', 'pushpa', 'baahubali', 'baahubali 2',
    'drishyam', 'premam', 'vikram', 'master', 'ponniyin selvan',
    'kantara', 'eega', 'enthiran', 'robot', 'bangalore days',
    'kaala', '2.0', 'sarkar', 'bigil', 'mankatha',
    // Korean
    'parasite', 'train to busan', 'oldboy', 'memories of murder', 'the handmaiden',
    // Japanese
    'spirited away', 'your name', 'rashomon', 'seven samurai', 'tokyo story',
    // French
    'amelie', 'the intouchables', 'la haine', 'blue is the warmest color', 'the artist',
    // Spanish
    'pan\'s labyrinth', 'the secret in their eyes', 'volver', 'y tu mama tambien', 'amores perros',
    // Chinese
    'crouching tiger hidden dragon', 'in the mood for love', 'hero', 'farewell my concubine',
    // Italian
    'cinema paradiso', 'life is beautiful', 'la dolce vita', '8 1/2',
    // German
    'the lives of others', 'das boot', 'run lola run',
    // Other international
    'city of god', 'the raid', 'a separation', 'waltz with bashir'
  ];
  
  try {
    const allMovies = [];
    const seenIds = new Set();
    
    // Fetch movies for each popular term (diverse languages)
    for (const term of popularTerms) {
      const movies = await searchMovies(term);
      movies.forEach(movie => {
        if (!seenIds.has(movie.id)) {
          seenIds.add(movie.id);
          allMovies.push(movie);
        }
      });
      
      // Increase limit to get more diverse movies including South Indian
      if (allMovies.length >= 40) break;
    }
    
    // Shuffle to mix languages
    const shuffled = allMovies.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 40);
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return [];
  }
};

