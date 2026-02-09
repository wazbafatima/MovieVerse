import React, { useEffect, useState, useCallback } from 'react'
import Header from './components/Header'
import MovieList from './components/MovieList'
import Loader from './components/Loader'
import './index.css'

const API_KEY = '2a6626ef'
const BASE_URL = 'https://www.omdbapi.com/'

export default function App() {
  const [query, setQuery] = useState('batman')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchMovies = useCallback(async (searchTerm) => {
    if (!searchTerm) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie`)
      const data = await res.json()
      console.log("data====>", data)
      if (data.Response === 'False') {
        setMovies([])
        setError(data.Error || 'No movies found')
        setLoading(false)
        return
      }

      // Fetch details for each movie to get IMDb rating
      const details = await Promise.all(
        (data.Search || []).map(async (m) => {
          try {
            const r = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${m.imdbID}&plot=short`)
            const det = await r.json()
            return { ...m, imdbRating: det?.imdbRating ?? 'N/A' }
          } catch (e) {
            return { ...m, imdbRating: 'N/A' }
          }
        })
      )

      setMovies(details)
    } catch (e) {
      setError('Failed to fetch movies. Please try again.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // initial load
    fetchMovies(query)
  }, [fetchMovies, query])

  const handleSearch = (term) => {
    setQuery(term)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={handleSearch} />

      <main className="container mx-auto px-4 py-8 flex-1">
        {loading && (
          <div className="flex justify-center py-16">
            <Loader />
          </div>
        )}

        {!loading && error && (
          <div className="text-center text-gray-300">{error}</div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="text-center text-gray-300">No movies found.</div>
        )}

        {!loading && movies.length > 0 && <MovieList movies={movies} />}
      </main>

      <footer className="bg-gray-800 text-gray-400 py-4 text-center text-sm">
        Made with ❤️ — Wazba Fatima 
      </footer>
    </div>
  )
}
