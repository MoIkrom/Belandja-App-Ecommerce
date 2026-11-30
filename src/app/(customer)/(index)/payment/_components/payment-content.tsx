"use client"

import Link from "next/link"
import CheckoutForm from "../../carts/_components/checkout-form"
import { useCart } from "@/hooks/useCart"

export default function PaymentContent() {
    const { products } = useCart()

    return (
        <main className="min-h-screen bg-[#F8FAFD] pb-10">
            <div className="container mx-auto max-w-[1130px] pt-12">
                <div className="mb-8">
                    <Link href="/carts" className="mb-4 inline-block text-sm font-semibold text-[#0D5CD7]">
                        ← Back to Cart
                    </Link>
                    <p className="mb-2 text-sm font-semibold text-[#0D5CD7]">Secure checkout</p>
                    <h1 className="text-3xl font-bold text-[#101828] sm:text-4xl">Payment</h1>
                </div>
                {products.length === 0 ? (
                    <div className="mb-20 rounded-3xl border border-dashed border-[#DDE3EA] bg-white px-6 py-16 text-center">
                        <p className="font-semibold text-[#616369]">Your cart is empty.</p>
                        <Link href="/catalogs" className="mt-4 inline-block rounded-full bg-[#0D5CD7] px-6 py-3 text-sm font-semibold text-white">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <CheckoutForm />
                )}
            </div>
        </main>
    )
}
