/* eslint-disable @next/next/no-img-element */
import { getUser } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { getImageUrl } from '@/lib/supabase'
import Link from 'next/link'

export default async function Navbar() {
    const {session, user} = await getUser()
    const profile = session && user.role === "customer"
        ? await prisma.user.findUnique({
            where: { id: user.id },
            select: { image: true }
        })
        : null
    const profileImageUrl = profile?.image
        ? getImageUrl(profile.image, "users")
        : "/assets/photos/p4.png"

  return (
    <nav className="container max-w-[1130px] mx-auto flex items-center justify-between bg-[#0D5CD7] p-5 rounded-3xl">
            <div className="flex shrink-0">
                <img src="/assets/logos/logo.svg" alt="icon" />
            </div>
            <ul className="flex items-center gap-[30px]">
                <li className="hover:font-bold hover:text-[#FFC736] transition-all duration-300 font-bold text-[#FFC736]">
                    <Link href="/catalogs">Shop</Link>
                </li>
                <li className="hover:font-bold hover:text-[#FFC736] transition-all duration-300 text-white">
                    <Link href="/categories">Categories</Link>
                </li>
                <li className="hover:font-bold hover:text-[#FFC736] transition-all duration-300 text-white">
                    <Link href="/">Testimonials</Link>
                </li>
                <li className="hover:font-bold hover:text-[#FFC736] transition-all duration-300 text-white">
                    <Link href="/">Rewards</Link>
                </li>
            </ul>
            <div className="flex items-center gap-3">
                <Link href="/carts">
                    <div className="w-12 h-12 flex shrink-0">
                        <img src="/assets/icons/cart.svg" alt="icon" />
                    </div>
                </Link>
                {session && user.role === "customer" ? (
                    <>
                    <p className="text-white">Hi, {user.name}</p>
                    <Link href="/profile" aria-label="Open profile" className="w-[48px] h-[48px] flex shrink-0 rounded-full p-1 border border-[#E5E5E5] overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={profileImageUrl} className="w-full h-full object-cover rounded-full" alt="photo" />
                    </Link>
                    </>
                ) : (
                    <>
                    <Link href="/sign-in" className="p-[12px_20px] bg-white rounded-full font-semibold">
                    Sign In
                </Link>
                <Link href="/sign-up" className="p-[12px_20px] bg-white rounded-full font-semibold">
                    Sign Up
                </Link>
                    </>
                )}
            </div>
        </nav>
  )
}
