import React from 'react'

import ReceipeSilder from './ReceipeSilder'
import TredingReceipe from './TredingReceipe'
import CategorySelect from './CategorySelect'
import { API_URL } from './useFetch'

const Homeview = ({ filterByCategory }) => {
    return (
        <>
            <main className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
        <ReceipeSilder
          title="Staff Curated Picks"
          fetchUrl={`${API_URL}search.php?f=c`}
        />

        <TredingReceipe
          title="Quick & Easy Meals"
          fetchUrl={`${API_URL}filter.php?a=Canadian`}
        />

        <CategorySelect filterByCategory={filterByCategory} />
            </main>
        </>
    )
}

export default Homeview