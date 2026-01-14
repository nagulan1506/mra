import React from 'react';
import StarRating from './StarRating';

const MovieDetails = ({ movie, onClose, onRatingChange }) => {
  if (!movie) return null;

  const handleRatingChange = (rating) => {
    if (onRatingChange) {
      onRatingChange(movie.id, rating);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Movie Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            {/* Poster */}
            <div className="md:col-span-1">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full rounded-lg shadow-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                }}
              />
            </div>

            {/* Details */}
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {movie.title}
              </h2>
              
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {movie.genre}
                </span>
                {movie.language && movie.language !== 'Unknown' && (
                  <>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {movie.language}
                    </span>
                  </>
                )}
                <span className="text-gray-600">•</span>
                <span className="text-gray-600">{movie.year}</span>
                {movie.runtime && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-600">{movie.runtime}</span>
                  </>
                )}
                {movie.rated && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs font-medium">
                      {movie.rated}
                    </span>
                  </>
                )}
                <span className="text-gray-600">•</span>
                <span className="text-gray-600">Directed by {movie.director}</span>
                {movie.country && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-600 text-sm">{movie.country}</span>
                  </>
                )}
              </div>

              {/* Average Rating */}
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Average Rating</p>
                <StarRating rating={movie.rating} interactive={false} size="lg" />
              </div>

              {/* User Rating */}
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">Your Rating</p>
                <StarRating
                  rating={movie.userRating}
                  onRatingChange={handleRatingChange}
                  interactive={true}
                  size="lg"
                />
                {movie.userRating > 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    You rated this movie {movie.userRating} out of 5 stars
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {movie.description}
                </p>
              </div>

              {/* Cast */}
              {movie.cast && movie.cast.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Cast
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.cast.map((actor, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;

