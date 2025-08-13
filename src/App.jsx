import { useEffect, useState } from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx'
import { useDebounce } from 'react-use'
import { getTrendingMovies, updateSearchCount } from './appwrite.js'

// Multiple API options for better global accessibility
const API_OPTIONS = {
  // Primary: OMDb API (more globally accessible)
  OMDB: {
    baseUrl: 'https://www.omdbapi.com/',
    key: '94f18064', // Your working OMDb API key
    method: 'GET'
  },
  // Fallback: TMDB API (if OMDb fails)
  TMDB: {
    baseUrl: 'https://api.themoviedb.org/3',
    key: import.meta.env.VITE_TMDB_API_KEY,
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`
    }
  }
}

const App = () => {
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [searchTerm, setSearchTerm] = useState('');

  const [movieList, setMovieList] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [trendingMovies, setTrendingMovies] = useState([]);

  // Debounce the search term to prevent making too many API requests
  // by waiting for the user to stop typing for 500ms
  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  // Fetch movies using OMDb API (more globally accessible)
  const fetchMoviesOMDb = async (query = '') => {
    try {
      // For OMDb, we need to use different endpoints for search vs popular movies
      let endpoint;
      if (query) {
        // Search for specific movies
        endpoint = `${API_OPTIONS.OMDB.baseUrl}?s=${encodeURIComponent(query)}&apikey=${API_OPTIONS.OMDB.key}&type=movie`;
      } else {
        // For popular movies, we'll search for some popular titles
        endpoint = `${API_OPTIONS.OMDB.baseUrl}?s=avengers&apikey=${API_OPTIONS.OMDB.key}&type=movie`;
      }

      console.log('Fetching from OMDb:', endpoint);
      const response = await fetch(endpoint);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('OMDb response:', data);

      if (data.Response === 'False') {
        throw new Error(data.Error || 'No movies found');
      }

      // Get detailed information for each movie to fetch ratings and language
      const detailedMovies = await Promise.all(
        data.Search?.map(async (movie) => {
          try {
            // Fetch detailed movie info using IMDb ID
            const detailResponse = await fetch(
              `${API_OPTIONS.OMDB.baseUrl}?i=${movie.imdbID}&apikey=${API_OPTIONS.OMDB.key}&type=movie`
            );
            
            if (detailResponse.ok) {
              const detailData = await detailResponse.json();
              
              return {
                id: movie.imdbID,
                title: movie.Title,
                release_date: movie.Year,
                poster_path: null,
                poster: movie.Poster !== 'N/A' ? movie.Poster : null,
                overview: detailData.Plot !== 'N/A' ? detailData.Plot : `Released in ${movie.Year}`,
                vote_average: detailData.imdbRating !== 'N/A' ? parseFloat(detailData.imdbRating) : null,
                vote_count: detailData.imdbVotes !== 'N/A' ? parseInt(detailData.imdbVotes.replace(/,/g, '')) : 0,
                original_language: detailData.Language !== 'N/A' ? detailData.Language.split(', ')[0] : null
              };
            }
          } catch (detailError) {
            console.log('Could not fetch details for:', movie.Title, detailError);
          }
          
          // Fallback to basic info if detailed fetch fails
          return {
            id: movie.imdbID,
            title: movie.Title,
            release_date: movie.Year,
            poster_path: null,
            poster: movie.Poster !== 'N/A' ? movie.Poster : null,
            overview: `Released in ${movie.Year}`,
            vote_average: null,
            vote_count: 0,
            original_language: null
          };
        }) || []
      );

      console.log('Detailed movies:', detailedMovies);
      return detailedMovies;
    } catch (error) {
      console.error('OMDb API failed:', error);
      return null;
    }
  }

  // Fallback to TMDB API if OMDb fails
  const fetchMoviesTMDB = async (query = '') => {
    try {
      if (!API_OPTIONS.TMDB.key) {
        throw new Error('TMDB API key not configured');
      }

      const endpoint = query
        ? `${API_OPTIONS.TMDB.baseUrl}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_OPTIONS.TMDB.baseUrl}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, {
        method: API_OPTIONS.TMDB.method,
        headers: API_OPTIONS.TMDB.headers
      });

      if (!response.ok) {
        throw new Error('Failed to fetch from TMDB');
      }

      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('TMDB API failed:', error);
      return null;
    }
  }

  // Track search history and update trending movies
  const trackSearch = (query, movieResults) => {
    if (!query || !movieResults || movieResults.length === 0) return;
    
    // Get the first movie result as the primary result for this search
    const primaryMovie = movieResults[0];
    
    // Get poster URL - handle both API structures
    let posterUrl = null;
    if (primaryMovie.poster_path) {
      posterUrl = `https://image.tmdb.org/t/p/w500/${primaryMovie.poster_path}`;
    } else if (primaryMovie.poster && primaryMovie.poster !== 'N/A') {
      posterUrl = primaryMovie.poster;
    }
    
    // Update search count in Appwrite
    updateSearchCount(primaryMovie.id, primaryMovie.title, primaryMovie.release_date || primaryMovie.year || 'Unknown', posterUrl);
  }

  // Main fetch function with fallback logic
  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');
    console.log('Starting to fetch movies for query:', query);

    try {
      // Try OMDb first (more globally accessible)
      console.log('Trying OMDb API...');
      let movies = await fetchMoviesOMDb(query);
      
      // If OMDb fails, try TMDB as fallback
      if (!movies && API_OPTIONS.TMDB.key) {
        console.log('OMDb failed, trying TMDB...');
        movies = await fetchMoviesTMDB(query);
      }

      // If both APIs fail, show error
      if (!movies) {
        throw new Error('Unable to fetch movies from available APIs');
      }

      console.log('Successfully fetched movies:', movies);
      setMovieList(movies);

      // Update search count if we have results
      if (query && movies.length > 0) {
        trackSearch(query, movies);
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage(`Error fetching movies: ${error.message}`);
      setMovieList([]);
    } finally {
      setIsLoading(false);
    }
  }

  const loadTrendingMovies = async () => {
    try {
      console.log('=== LOADING TRENDING MOVIES ===');
      console.log('Starting loadTrendingMovies function...');
      
      // Fetch trending movies from Appwrite database
      const movies = await getTrendingMovies();
      console.log('Movies returned from Appwrite:', movies);
      
      if (movies && movies.length > 0) {
        // For movies without posters, try to fetch poster information
        const moviesWithPosters = await Promise.all(
          movies.map(async (movie) => {
            if (movie.poster_url) {
              return movie; // Already has poster
            }
            
            // Try to fetch poster from OMDb API using the movie title
            try {
              const response = await fetch(
                `${API_OPTIONS.OMDB.baseUrl}?t=${encodeURIComponent(movie.title)}&apikey=${API_OPTIONS.OMDB.key}&type=movie`
              );
              
              if (response.ok) {
                const data = await response.json();
                if (data.Response === 'True' && data.Poster && data.Poster !== 'N/A') {
                  // Update the movie with poster URL
                  const updatedMovie = { ...movie, poster_url: data.Poster };
                  
                  // Update the database with the poster URL
                  try {
                    await updateSearchCount(movie.movieId, movie.title, movie.releaseDate, data.Poster);
                  } catch (updateError) {
                    console.log('Could not update poster in database:', updateError);
                  }
                  
                  return updatedMovie;
                }
              }
            } catch (fetchError) {
              console.log('Could not fetch poster for:', movie.title, fetchError);
            }
            
            return movie; // Return original movie if no poster found
          })
        );
        
        setTrendingMovies(moviesWithPosters);
        console.log('Trending movies state updated with posters');
      } else {
        console.log('No trending movies found in database');
        setTrendingMovies([]);
      }
    } catch (error) {
      console.error(`Error in loadTrendingMovies: ${error}`);
      setTrendingMovies([]); // Set empty array on error
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  // Test API on component mount
  useEffect(() => {
    console.log('Component mounted, testing API...');
    fetchMovies(); // This will fetch popular movies on page load
  }, []);

  return (
    <main>
      <div className="pattern"/>

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle</h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {trendingMovies && trendingMovies.length > 0 && (
          <section className="trending">
            <h2>🔥 Trending Movies</h2>
            <p style={{textAlign: 'center', marginBottom: '20px', color: '#666'}}>
              Your top 5 most searched movies
            </p>


            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img 
                    src={movie.poster_url || '/no-movie.png'} 
                    alt={movie.title}
                    onError={(e) => {
                      console.log('Trending poster failed:', movie.poster_url);
                      e.target.src = '/no-movie.png';
                    }}
                    style={{
                      width: '140px',
                      height: '210px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />
                  <p style={{fontSize: '12px', textAlign: 'center', marginTop: '5px'}}>
                    {movie.title}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : movieList && movieList.length > 0 ? (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          ) : (
            <p>No movies found. Try searching for a movie!</p>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
