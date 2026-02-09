import React, { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const term = value.trim()
    if (term) onSearch(term)
  }

  return (
    <form onSubmit={submit} className="w-full">
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>

      <div className="relative">
        {/* Search Icon */}
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.387-1.414 1.414-4.387-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z"
              clipRule="evenodd"
            />
          </svg>
        </span>

        {/* Input */}
        <input
          id="movie-search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search movies..."
          className="w-full bg-gray-800 text-gray-100 placeholder-gray-400 rounded-md py-2 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Search movies"
        />
      </div>
    </form>
  )
}
