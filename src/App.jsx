import { useCallback, useRef, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Cuisine from './components/Cuisine'
import SearchView from './components/SearchView'
import Homeview from './components/Homeview'
import ReceipeDetailView from './components/ReceipeDetailView'


const API_URL = 'https://www.themealdb.com/api/json/v1/1/'

const App = () => {
  const [searchResult, setSearchResult] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const requestIdRef = useRef(0);
  const lastFetchKeyRef = useRef(null);

  const fetchRecipes = useCallback(async (endpoint, fetchKey) => {
    const requestId = ++requestIdRef.current;
    lastFetchKeyRef.current = fetchKey;
    setSearchResult([]);
    setSearchLoading(true);

    try {
      const res = await fetch(`${API_URL}${endpoint}`);
      if (!res.ok) throw new Error(`Error: ${res.status}`);

      const result = await res.json();
      if (requestId === requestIdRef.current) {
        setSearchResult(result?.meals || []);
      }
    } catch (error) {
      if (requestId === requestIdRef.current) {
        console.log(error);
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setSearchLoading(false);
      }
    }
  }, []);

  const filterRecipe = useCallback(
    (query, filterType) => {
      const encoded = encodeURIComponent(query);
      fetchRecipes(`filter.php?${filterType}=${encoded}`, `${filterType}:${query}`);
    },
    [fetchRecipes]
  );

  // filter by category
  const filterByCategory = useCallback(
    (category) => {
      filterRecipe(category, "c");
    },
    [filterRecipe]
  );

  // filter by area
  const filterByArea = useCallback(
    (area) => {
      filterRecipe(area, "a");
    },
    [filterRecipe]
  );

  const handleSearch = useCallback(
    (query) => {
      const encoded = encodeURIComponent(query);
      fetchRecipes(`search.php?s=${encoded}`, `s:${query}`);
    },
    [fetchRecipes]
  );

  const ensureSearchResults = useCallback(
    (query, type) => {
      if (!query) return;
      const filterType = type === "a" || type === "c" ? type : "s";
      const key = `${filterType}:${query}`;
      if (lastFetchKeyRef.current === key) return;

      if (filterType === "a") {
        filterByArea(query);
      } else if (filterType === "c") {
        filterByCategory(query);
      } else {
        handleSearch(query);
      }
    },
    [filterByArea, filterByCategory, handleSearch]
  );

  return (
    <>
      <Router>
        <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
          <Navbar handleSearch={handleSearch} />
          <Cuisine filterByArea={filterByArea} />
          <Routes>
            <Route path="/" element={<Homeview filterByCategory={filterByCategory} />} />
            <Route path="/recipe/:id" element={<ReceipeDetailView />} />
            <Route
              path="/search/:query"
              element={
                <SearchView
                  meals={searchResult}
                  loading={searchLoading}
                  ensureSearchResults={ensureSearchResults}
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
