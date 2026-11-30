"use client"

import React, { useMemo } from "react"
import CartProducts from "./cart-products"
import { useCart } from "@/hooks/useCart"
import { rupiahFormat } from "@/lib/utils"
import Link from "next/link"
import { ShoppingBag, ArrowRight } from "lucide-react"

export default function CartContent() {
    const { products } = useCart()
    const grandTotal = useMemo(
        () => products.reduce((total, item) => total + item.price * item.quantity, 0),
        [products]
    )

    return (
        <>
            <div id="title" className="container max-w-[1130px] mx-auto flex items-center justify-between">
                <div className="flex flex-col gap-5">
                    <div className="flex gap-5 items-center">
                        <Link href="/catalogs" className="page text-sm text-[#6A7789]">Shop</Link>
                        <span className="text-sm text-[#6A7789]">/</span>
                        <span className="page text-sm text-black">Cart</span>
                    </div>
                    <h1 className="text-3xl font-bold leading-tight sm:text-4xl">My Shopping Cart</h1>
                </div>
            </div>
            {products.length === 0 ? (
                <div className="container mx-auto max-w-[1130px] pb-24 pt-12">
                    <div className="flex flex-col items-center rounded-3xl border border-dashed border-[#DDE3EA] bg-white px-6 py-16 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF5FF] text-[#0D5CD7]">
                            <ShoppingBag className="h-7 w-7" />
                        </div>
                        <h2 className="text-xl font-bold text-[#101828]">Your cart is empty</h2>
                        <p className="mt-2 text-sm text-[#6A7789]">Add products before continuing to payment.</p>
                        <Link href="/catalogs" className="mt-5 rounded-full bg-[#0D5CD7] px-6 py-3 text-sm font-semibold text-white">
                            Browse Products
                        </Link>
                    </div>
                </div>
            ) : (
                <>
                    <CartProducts />
                    <div className="container mx-auto max-w-[1130px] pb-24">
                        <div className="ml-auto mt-6 flex w-full max-w-[430px] flex-col gap-4 rounded-3xl border border-[#E5E5E5] bg-white p-6">
                            <div className="flex items-center justify-between">
                                <p className="text-[#616369]">Subtotal</p>
                                <p className="font-bold text-[#101828]">{rupiahFormat(grandTotal)}</p>
                            </div>
                            <div className="flex items-center justify-between border-t border-[#EEF0F3] pt-4">
                                <p className="font-bold text-[#101828]">Grand Total</p>
                                <p className="text-2xl font-bold text-[#0D5CD7]">{rupiahFormat(grandTotal)}</p>
                            </div>
                            <Link href="/payment" className="flex items-center justify-center gap-2 rounded-full bg-[#0D5CD7] px-6 py-3 font-semibold text-white">
                                Continue to Payment <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </>
    )
}
