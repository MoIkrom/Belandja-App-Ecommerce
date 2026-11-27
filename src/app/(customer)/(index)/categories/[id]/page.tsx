import Link from "next/link"
import { notFound } from "next/navigation"
import Navbar from "../../_components/navbar"
import CardProduct from "../../_components/card-product"
import prisma from "@/lib/prisma"
import { getImageUrl } from "@/lib/supabase"

export default async function CategoryDetailPage({
    params
}: {
    params: { id: string }
}) {
    const id = Number(params.id)
    if (!Number.isInteger(id)) notFound()

    const category = await prisma.category.findUnique({
        where: { id },
        include: {
            products: {
                select: {
                    id: true,
                    name: true,
                    price: true,
                    images: true
                },
                orderBy: { created_at: "desc" }
            }
        }
    })

    if (!category) notFound()

    const products = category.products.map((product) => ({
        id: product.id,
        name: product.name,
        category_name: category.name,
        price: Number(product.price),
        image_url: getImageUrl(product.images[0], "products")
    }))

    return (
        <>
            <header className="bg-[#EFF3FA] pt-[30px] pb-[70px]">
                <Navbar />
            </header>
            <main className="min-h-[70vh] bg-[#F8FAFD] pb-24">
                <div className="container mx-auto max-w-[1130px] pt-12">
                    <div className="mb-8">
                        <Link href="/categories" className="mb-4 inline-block text-sm font-semibold text-[#0D5CD7]">← All Categories</Link>
                        <p className="mb-2 text-sm font-semibold text-[#0D5CD7]">{products.length} products</p>
                        <h1 className="text-4xl font-bold text-[#101828]">{category.name}</h1>
                    </div>

                    {products.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-[#DDE3EA] bg-white py-16 text-center text-[#616369]">
                            No products in this category yet.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {products.map((product) => (
                                <CardProduct key={product.id} item={product} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    )
}
