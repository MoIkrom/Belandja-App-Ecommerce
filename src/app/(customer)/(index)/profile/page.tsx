import Navbar from "../_components/navbar"
import { getUser } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { dateFormat, rupiahFormat } from "@/lib/utils"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getImageUrl } from "@/lib/supabase"
import ProfileForm from "./_components/profile-form"
import ProfileLogout from "./_components/profile-logout"
import { Box, ChevronRight, Clock3, Package, ShieldCheck, UserRound } from "lucide-react"

export default async function ProfilePage() {
    const { session, user } = await getUser()

    if (!session || !user) {
        redirect("/sign-in")
    }

    const profile = await prisma.user.findUnique({
        where: { id: user.id },
        select: { name: true, email: true, image: true }
    })

    const orders = await prisma.order.findMany({
        where: { user_id: user.id },
        orderBy: { created_at: "desc" },
        take: 5,
        select: {
            id: true,
            code: true,
            total: true,
            status: true,
            created_at: true
        }
    })

    if (!profile) {
        redirect("/sign-in")
    }

    const profileImageUrl = profile.image
        ? getImageUrl(profile.image, "users")
        : "/assets/photos/p4.png"

    return (
        <>
            <header className="bg-[#EFF3FA] pt-[30px] pb-[50px]">
                <Navbar />
            </header>

            <main className="min-h-screen bg-[#F8FAFD] pb-20">
                <div className="container mx-auto max-w-[1130px] pt-12">
                    <div className="mb-8 flex items-end justify-between">
                        <div>
                            <p className="mb-2 text-sm font-semibold text-[#0D5CD7]">Account</p>
                            <h1 className="text-4xl font-bold text-[#101828]">My Profile</h1>
                        </div>
                        <Link href="/" className="hidden rounded-full border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-semibold text-[#616369] sm:block">
                            Back to Shop
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
                            <aside className="h-fit rounded-3xl border border-[#E5E5E5] bg-white p-5">
                                <div className="flex items-center gap-4 border-b border-[#EEF0F3] pb-5">
                                    <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#EAF2FF] text-[#0D5CD7]">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={profileImageUrl} alt={profile.name} className="h-full w-full object-cover" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate font-bold text-[#101828]">{profile.name}</p>
                                        <p className="truncate text-sm text-[#6A7789]">{profile.email}</p>
                                    </div>
                                </div>
                                <nav className="flex flex-col gap-2 py-4">
                                    <button className="flex items-center gap-3 rounded-2xl bg-[#EFF5FF] px-4 py-3 text-left font-semibold text-[#0D5CD7]">
                                        <UserRound className="h-5 w-5" /> Personal Info
                                    </button>
                                    <Link href="/carts" className="flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold text-[#616369] hover:bg-[#F8FAFD]">
                                        <Package className="h-5 w-5" /> My Cart
                                    </Link>
                                </nav>
                                <ProfileLogout />
                            </aside>

                            <section className="flex flex-col gap-6">
                                <div className="rounded-3xl border border-[#E5E5E5] bg-white p-7">
                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <h2 className="text-xl font-bold text-[#101828]">Personal Information</h2>
                                            <p className="mt-1 text-sm text-[#6A7789]">Manage your account details</p>
                                        </div>
                                        <ShieldCheck className="h-6 w-6 text-[#0D5CD7]" />
                                    </div>

                                    <ProfileForm name={profile.name} email={profile.email} imageUrl={profileImageUrl} />
                                </div>

                                <div className="rounded-3xl border border-[#E5E5E5] bg-white p-7">
                                    <div className="mb-5 flex items-center justify-between">
                                        <div>
                                            <h2 className="text-xl font-bold text-[#101828]">Recent Orders</h2>
                                            <p className="mt-1 text-sm text-[#6A7789]">Track and review your purchases</p>
                                        </div>
                                        <Box className="h-6 w-6 text-[#0D5CD7]" />
                                    </div>

                                    {orders.length === 0 ? (
                                        <div className="rounded-2xl border border-dashed border-[#DDE3EA] px-5 py-10 text-center">
                                            <Package className="mx-auto mb-3 h-8 w-8 text-[#AAB4C2]" />
                                            <p className="font-semibold text-[#616369]">No orders yet</p>
                                            <Link href="/catalogs" className="mt-2 inline-block text-sm font-semibold text-[#0D5CD7]">Browse products</Link>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col">
                                            {orders.map((order) => (
                                                <div key={order.id} className="flex items-center justify-between border-b border-[#EEF0F3] py-4 last:border-0">
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF5FF]">
                                                            <Box className="h-5 w-5 text-[#0D5CD7]" />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-[#101828]">#{order.code}</p>
                                                            <p className="mt-1 flex items-center gap-1 text-xs text-[#6A7789]"><Clock3 className="h-3 w-3" /> {dateFormat(order.created_at)}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-5">
                                                        <div className="text-right">
                                                            <p className="font-bold text-[#0D5CD7]">{rupiahFormat(Number(order.total))}</p>
                                                            <p className="mt-1 text-xs font-semibold capitalize text-[#616369]">{order.status}</p>
                                                        </div>
                                                        <ChevronRight className="h-5 w-5 text-[#AAB4C2]" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </section>
                        </div>
                </div>
            </main>
        </>
    )
}
