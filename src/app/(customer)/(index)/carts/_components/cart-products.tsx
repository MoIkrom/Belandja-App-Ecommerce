"use client"

import { useCart } from '@/hooks/useCart'
import { rupiahFormat } from '@/lib/utils'
import React from 'react'

export default function CartProducts() {
    const {products, decreaseQuantity, increaseQuantity, removeProduct} = useCart()

  return (
    <div id="cart" className="container max-w-[1130px] mx-auto flex flex-col gap-5 mt-[50px]">
        {products.map((cart) => (
            <div key={cart.id + cart.name} className="product-total-card flex flex-col items-stretch gap-4 rounded-[20px] border border-[#E5E5E5] bg-white p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
            <div className="flex w-full min-w-0 items-center gap-4 sm:w-[340px] sm:gap-5">
                <div className="w-[120px] h-[70px] flex shrink-0 overflow-hidden items-center justify-center">
                    <img src={cart.image_url} className="w-full h-full object-contain" alt={cart.name} loading="lazy" decoding="async" />
                </div>
                <div className="flex flex-col gap-1">
                    <p className="font-semibold leading-[22px]">{cart.name}</p>
                    <p className="text-sm text-[#616369]">{cart.category_name}</p>
                </div>
            </div>
            <div className="flex min-w-0 justify-between gap-2 sm:w-[150px] sm:flex-col">
                <p className="text-sm text-[#616369]">Price</p>
                <p className="font-semibold text-[#0D5CD7] leading-[22px]">{rupiahFormat(cart.price)}</p>
            </div>
            <div className="flex min-w-0 items-center justify-between gap-2 sm:w-[120px] sm:flex-col sm:items-start">
                <p className="text-sm text-[#616369]">Quantity</p>
                <div className="flex items-center gap-3">
                    <button type='button' onClick={() => decreaseQuantity(cart.id)} className="w-6 h-6 flex shrink-0">
                        <img src="assets/icons/minus-cirlce.svg" alt="minus" />
                    </button>
                    <p className="text-[#0D5CD7] font-semibold leading-[22px]">{cart.quantity}</p>
                    <button type='button' onClick={() => increaseQuantity(cart.id)} className="w-6 h-6 flex shrink-0">
                        <img src="assets/icons/add-circle.svg" alt="plus" />
                    </button>
                </div>
            </div>
            <div className="flex min-w-0 justify-between gap-2 sm:w-[150px] sm:flex-col">
                <p className="text-sm text-[#616369]">Total</p>
                <p className="font-semibold text-[#0D5CD7] leading-[22px]">{rupiahFormat(cart.price * cart.quantity)}</p>
            </div>
            <button type='button' onClick={() => removeProduct(cart.id)} className="w-full rounded-full border border-[#E5E5E5] bg-white p-[12px_24px] text-center font-semibold sm:w-auto">Remove</button>
        </div>
        ))}
    </div>
  )
}
