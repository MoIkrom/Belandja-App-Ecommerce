/* eslint-disable @next/next/no-img-element */
import { getUser } from '@/lib/auth'
import { getImageUrl } from '@/lib/supabase'
import Link from 'next/link'

export default async function Navbar() {
    const {session, user} = await getUser()
    const profileImageUrl = user?.role === "customer" && user.image
        ? getImageUrl(user.image, "users")
        : "/assets/photos/p4.png"

  return (
    <nav className="container max-w-[1130px] mx-auto flex flex-col items-stretch justify-between gap-4 rounded-3xl bg-[#0D5CD7] p-4 md:flex-row md:items-center md:p-5">
            <div className="flex shrink-0">
                <img src="/assets/logos/logo.svg" alt="Belandja" width="150" height="32" />
            </div>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:gap-[30px]">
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
            <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/carts">
                    <div className="w-12 h-12 flex shrink-0">
                        <img src="/assets/icons/cart.svg" alt="Cart" width="48" height="48" />
                    </div>
                </Link>
                {session && user?.role === "customer" ? (
                    <>
                    <p className="hidden max-w-36 truncate text-white sm:block">Hi, {user.name}</p>
                    <Link href="/profile" aria-label="Open profile" className="w-[48px] h-[48px] flex shrink-0 rounded-full p-1 border border-[#E5E5E5] overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={profileImageUrl} className="w-full h-full object-cover rounded-full" alt="Profile photo" width="48" height="48" />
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
