import Link from "next/link"
import Navbar from "../_components/navbar"
import prisma from "@/lib/prisma"
import { Monitor, Smartphone, Watch, Gamepad2, Headphones, Home } from "lucide-react"

const icons = [Smartphone, Monitor, Watch, Gamepad2, Headphones, Home]

export default async function CategoriesPage() {
    const categories = await prisma.category.findMany({
        include: {
            _count: { select: { products: true } }
        },
        orderBy: { name: "asc" }
    })

    return (
        <>
            <header className="bg-[#EFF3FA] pt-[30px] pb-[70px]">
                <Navbar />
            </header>
            <main className="min-h-[70vh] bg-[#F8FAFD] pb-24">
                <div className="container mx-auto max-w-[1130px] pt-12">
                    <div className="mb-8 flex items-end justify-between">
                        <div>
                            <p className="mb-2 text-sm font-semibold text-[#0D5CD7]">Shop by category</p>
                            <h1 className="text-4xl font-bold text-[#101828]">Browse Categories</h1>
                        </div>
                        <Link href="/catalogs" className="rounded-full border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-semibold text-[#616369]">
                            View All Products
                        </Link>
                    </div>

                    {categories.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-[#DDE3EA] bg-white py-16 text-center text-[#616369]">
                            No categories available yet.
                        </div>
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {categories.map((category, index) => {
                                const Icon = icons[index % icons.length]
                                return (
                                    <Link
                                        key={category.id}
                                        href={`/categories/${category.id}`}
                                        className="group flex items-center justify-between rounded-3xl border border-[#E5E5E5] bg-white p-6 transition hover:-translate-y-1 hover:border-[#0D5CD7]/30 hover:shadow-lg"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF5FF] text-[#0D5CD7] transition group-hover:bg-[#0D5CD7] group-hover:text-white">
                                                <Icon className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-[#101828]">{category.name}</p>
                                                <p className="mt-1 text-sm text-[#6A7789]">{category._count.products} products</p>
                                            </div>
                                        </div>
                                        <span className="text-xl text-[#AAB4C2] transition group-hover:translate-x-1 group-hover:text-[#0D5CD7]">→</span>
                                    </Link>
                                )
                            })}
                        </div>
                    )}
                </div>
            </main>
        </>
    )
}
