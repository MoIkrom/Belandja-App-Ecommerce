"use client"

import { useFilter } from '@/hooks/useFilter'
import React, { useEffect, useState } from 'react'

export default function SearchBar() {
    const {setFilter} = useFilter()
    const [query, setQuery] = useState<string>("")

    useEffect(() => {
        const debounceInput = setTimeout(() => {

            setFilter({
                search: query
            })
        }, 1500)

        return () => clearTimeout(debounceInput)
    }, [query])

  return (
    <div id="title" className="container max-w-[1130px] mx-auto flex flex-col items-stretch justify-between gap-6 sm:gap-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-5">
            <div className="flex gap-5 items-center">
                <a className="page text-sm text-[#6A7789] last-of-type:text-black">Shop</a>
                <span className="text-sm text-[#6A7789]">/</span>
                <a className="page text-sm text-[#6A7789] last-of-type:text-black">Browse</a>
                <span className="text-sm text-[#6A7789]">/</span>
                <a className="page text-sm text-[#6A7789] last-of-type:text-black">Catalog</a>
            </div>
            <h1 className="font-bold text-3xl leading-tight sm:text-4xl">Our Product Catalog</h1>
        </div>
        <form action="" className="w-full max-w-[480px] bg-white flex items-center gap-[10px] rounded-full border border-[#E5E5E5] p-[12px_20px] focus-within:ring-2 focus-within:ring-[#FFC736] transition-all duration-300">
            <input type="text" id="" name="" onChange={(e) => {
                setQuery(e.target.value)
                
            }} className="appearance-none outline-none w-full placeholder:text-[#616369] placeholder:font-normal font-semibold text-black" placeholder="Search product by name, brand, category" />
            <button type="submit" className="flex shrink-0">
                <img src="assets/icons/search-normal.svg" alt="icon" />
            </button>
        </form>
    </div>
  )
}
