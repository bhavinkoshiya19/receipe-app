import React from 'react'

import ReceipeSilder from './ReceipeSilder'
import TredingReceipe from './TredingReceipe'
import CategorySelect from './CategorySelect'
import { API_URL } from './useFetch'

const Homeview = () => {
    return (
        <>
            <main className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
                <ReceipeSilder title="Featured Recipes" fetchUrl={`${API_URL}search.php?f=a`} />

                <TredingReceipe title="Quick trending Recipes" fetchUrl={`${API_URL}search.php?f=a`} />
                {/* <TredingReceipe title="Quick trending Recipes" fetchUrl={`${API_URL}filter.php?c=Canadian`} /> */}

                <CategorySelect />
                {/* <CategorySelect title="fetchUrl Recipes" fetchUrl={`${API_URL}search.php?f=c`} /> */}
            </main>
        </>
    )
}

export default Homeview