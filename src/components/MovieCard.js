import React from 'react';
import StarRating from './StarRating';

const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      onClick={() => onClick(movie)}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
    >
      <div className="relative">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-80 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
          }}
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-semibold">
          {movie.year}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-sm font-medium">
            {movie.genre}
          </span>
          {movie.language && movie.language !== 'Unknown' && (
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
              {movie.language}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <StarRating rating={movie.rating} interactive={false} size="sm" />
          {movie.userRating > 0 && (
            <span className="text-xs text-gray-500">
              Your rating: {movie.userRating}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

