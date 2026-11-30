import React from 'react'
import Navbar from '../_components/navbar'
import SearchBar from './_components/search-bar'
import FilterPrice from './_components/filter-price'
import FilterStock from './_components/filter-stock'
import FilterBrands from './_components/filter-brands'
import FilterLocation from './_components/filter-location'
import FilterCategories from './_components/filter-categories'
import ProductListing from './_components/product-listing'

export default function CatalogPage() {
  return (
    <>
    <header className="bg-[#EFF3FA] pt-[30px] min-h-[220px] -mb-[120px] sm:min-h-[260px] sm:-mb-[150px] lg:h-[351px] lg:min-h-0 lg:-mb-[181px]">
        <Navbar />
    </header>
    <SearchBar />
    <div id="catalog" className="container max-w-[1130px] mx-auto mt-8 flex flex-col gap-6 pb-16 lg:mt-[50px] lg:flex-row lg:gap-[30px] lg:pb-[100px]">
        <form action="" className="flex w-full flex-col gap-5 rounded-[30px] border border-[#E5E5E5] bg-white p-5 sm:p-[30px] lg:w-[290px] lg:shrink-0">
            <h2 className="font-bold text-2xl leading-[34px]">Filters</h2>
            <FilterPrice />
            <hr className="border-[#E5E5E5]" />
            <FilterStock />
            <hr className="border-[#E5E5E5]" />
            <FilterBrands />
            <hr className="border-[#E5E5E5]" />
            <FilterLocation />
            <hr className="border-[#E5E5E5]" />
            <FilterCategories />
        </form>
        <div className="flex w-full min-w-0 flex-col gap-6 rounded-[30px] border border-[#E5E5E5] bg-white p-5 sm:p-[30px] lg:flex-1">
            <h2 className="font-bold text-2xl leading-[34px]">Products</h2>
            <ProductListing />
        </div>
    </div>
    </>
  )
}
