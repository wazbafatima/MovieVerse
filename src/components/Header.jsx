import React from 'react'
import SearchBar from './SearchBar'

export default function Header({ onSearch }) {
  return (
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A2 2 0 0122 9.618V18a2 2 0 01-2 2H4a2 2 0 01-2-2V6.5A2.5 2.5 0 014.5 4H12" />
            </svg>
          </div>
          <div>
            <h1 className="text-white text-lg font-semibold">MovieVerse</h1>
            <p className="text-gray-400 text-xs">Discover. Stream. Enjoy.</p>
          </div>
        </div>

        <div className="flex-1 max-w-xl ml-6">
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </header>
  )
}
