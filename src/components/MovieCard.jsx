import React from 'react'

function Poster({ src, title }) {
  const fallback = 'https://via.placeholder.com/400x600?text=No+Image'
  return (
    <img
      src={src === 'N/A' ? fallback : src}
      alt={title}
      className="w-full h-64 object-cover rounded-t-md bg-gray-700"
      loading="lazy"
    />
  )
}

export default function MovieCard({ movie }) {
  return (
    <article className="bg-gray-800 rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <Poster src={movie.Poster} title={movie.Title} />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white truncate" title={movie.Title}>
          {movie.Title}
        </h3>
        <div className="mt-2 flex items-center justify-between text-sm text-gray-300">
          <div>
            <span className="mr-2">⭐ {movie.imdbRating ?? 'N/A'}</span>
            <span className="text-gray-400">{movie.Type} • {movie.Year}</span>
          </div>
          <div className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm font-medium">$9.99</div>
        </div>
      </div>
    </article>
  )
}
