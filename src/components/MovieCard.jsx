import React from 'react'

const MovieCard = ({ movie: {
  title, 
  vote_average, 
  poster_path, 
  release_date, 
  original_language,
  // OMDb API fields
  poster,
  year
} }) => {
  // Debug: log what we're receiving
  console.log('MovieCard received movie:', { title, poster_path, poster, vote_average, original_language, release_date, year });
  
  // Handle both API data structures - OMDb returns full URLs, TMDB returns paths
  const posterUrl = poster_path 
    ? `https://image.tmdb.org/t/p/w500/${poster_path}` 
    : poster && poster !== 'N/A' 
      ? poster 
      : '/no-movie.png';
  
  console.log('Final poster URL:', posterUrl);
  
  const releaseYear = release_date 
    ? release_date.split('-')[0] 
    : year || 'N/A';
  
  const language = original_language || 'Unknown';
  
  // Handle rating display - OMDb ratings are out of 10, TMDB are out of 10
  const ratingDisplay = vote_average ? `${vote_average.toFixed(1)}/10` : 'N/A';

  return (
    <div className="movie-card">
      <img
        src={posterUrl}
        alt={title}
        onError={(e) => {
          console.log('Image failed to load:', posterUrl);
          e.target.src = '/no-movie.png';
        }}
        style={{ 
          width: '100%', 
          height: 'auto', 
          objectFit: 'cover',
          minHeight: '300px'
        }}
      />

      <div className="mt-4">
        <h3>{title}</h3>

        <div className="content">
          <div className="rating">
            <img src="star.svg" alt="Star Icon" />
            <p>{ratingDisplay}</p>
          </div>

          <span>•</span>
          <p className="lang">{language}</p>

          <span>•</span>
          <p className="year">{releaseYear}</p>
        </div>
      </div>
    </div>
  )
}
export default MovieCard
