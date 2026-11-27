"use client"

import { LogOut } from "lucide-react"
import { logout } from "../lib/actions"

export default function ProfileLogout() {
    return (
        <form action={logout}>
            <button type="submit" className="flex w-full items-center gap-3 border-t border-[#EEF0F3] px-4 pt-4 text-left font-semibold text-red-500">
                <LogOut className="h-5 w-5" /> Sign Out
            </button>
        </form>
    )
}
