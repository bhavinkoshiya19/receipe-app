import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Cuisine from './components/Cuisine'
import SearchView from './components/SearchView'
import Homeview from './components/Homeview'




function App() {


  return (
    <>
      <Router>
      <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
         <Navbar />
         <Cuisine />
          <Routes>
          <Route path="/" element={<Homeview />} />
          {/* <Route path="/search" element={<SearchView />} /> */}
        </Routes>
      </div>
      </Router>
    </>
  )
}

export default App
