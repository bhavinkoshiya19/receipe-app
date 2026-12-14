import React from 'react'
import { Globe } from 'lucide-react'

const Cuisine = () => {
    const cuisines = [
        'American',
        'British',
        'Canadian',
        'Chinese',
        'Indian',
        'Mexican',
        'Italian',
        'Thai',
    ]
    return (
        <>
            <div className='bg-gray-950/80 border-b border-y-gray-800/50 shadow-inner shadow-black/50'>
                <div className='max-w-8xl mx-auto px-4 lg:px-8 overflow-x-auto scrollbar-hide'>
                    <div className='flex space-x-4 py-3 items-center'>
                        <div className='flex items-center text-lg font-bold text-yellow-400 pr-3 whitespace-nowrap'>
                            <Globe className='mr-2 w-5 h-5' />Globe Cuisines:
                        </div>
                        {cuisines.map((area) => <button key={area} className='cursor-pointer text-gray-300 text-sm
                        whitespace-nowrap font-medium hover:text-white transition duration-200
                        py-1.5 px-4 rounded-full bg-gray-800 border-gray-700 
                        hover:bg-blue-600 hover:shadow-lg
                        hover:shadow-blue-800 transform hover: scale-[1.05]'>{area}</button>)}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cuisine