import React, { useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ChevronLeft, Loader } from 'lucide-react'
import ReceipeCard from './ReceipeCard'

const SearchView = ({ meals = [], loading = false, ensureSearchResults }) => {
  const { query } = useParams()
  const [searchParams] = useSearchParams()
  const filterType = searchParams.get('type')

  useEffect(() => {
    ensureSearchResults?.(query, filterType)
  }, [query, filterType, ensureSearchResults])

  return (
    <main className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
      <Link
        to='/'
        className='text-yellow-400 hover:text-yellow-300 flex items-center mb-6 font-medium transition text-lg group'
      >
        <ChevronLeft className='w-6 h-6 mr-1 transition' />
        Back to Dashboard
      </Link>

      {loading && (
        <div className='text-center p-8 text-gray-300'>
          <Loader className='animate-spin inline-block mr-2 text-blue-400' />
          Searching the database...
        </div>
      )}

      {!loading && (!meals || meals.length === 0) && (
        <div className='text-center p-12 bg-gray-900 rounded-2xl border border-gray-800 text-gray-400'>
          No recipes found for "{query}". Try another search term.
        </div>
      )}

      {!loading && meals.length > 0 && (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12'>
          {meals.map((meal, index) => (
            <ReceipeCard key={meal.idMeal || index} meal={meal} />
          ))}
        </div>
      )}
    </main>
  )
}

export default SearchView
