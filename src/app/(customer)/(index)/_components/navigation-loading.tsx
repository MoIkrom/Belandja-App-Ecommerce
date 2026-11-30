"use client"

import { usePathname } from "next/navigation"
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useState
} from "react"

const NavigationLoadingContext = createContext<(() => void) | null>(null)

export function NavigationLoadingProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname()
    const [isLoading, setIsLoading] = useState(false)
    const startLoading = useCallback(() => setIsLoading(true), [])

    useEffect(() => {
        setIsLoading(false)
    }, [pathname])

    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return
            }

            const target = event.target
            if (!(target instanceof Element)) return

            const link = target.closest("a[href]")
            if (
                !(link instanceof HTMLAnchorElement) ||
                link.hasAttribute("download") ||
                (link.target && link.target !== "_self")
            ) {
                return
            }

            const destination = new URL(link.href)
            if (
                destination.origin !== window.location.origin ||
                destination.pathname === window.location.pathname
            ) {
                return
            }

            startLoading()
        }

        document.addEventListener("click", handleClick, true)
        return () => document.removeEventListener("click", handleClick, true)
    }, [startLoading])

    return (
        <NavigationLoadingContext.Provider value={startLoading}>
            <div aria-busy={isLoading} inert={isLoading}>
                {children}
            </div>
            {isLoading && (
                <div
                    className="fixed inset-0 z-[100] flex cursor-wait items-center justify-center bg-white/70 backdrop-blur-[2px]"
                    role="status"
                    aria-live="polite"
                    aria-label="Loading page"
                >
                    <span className="sr-only">Loading page</span>
                    <div
                        aria-hidden="true"
                        className="h-12 w-12 animate-spin rounded-full border-4 border-[#0D5CD7]/20 border-t-[#0D5CD7]"
                    />
                </div>
            )}
        </NavigationLoadingContext.Provider>
    )
}

export function useNavigationLoading() {
    const startLoading = useContext(NavigationLoadingContext)
    if (!startLoading) {
        throw new Error("useNavigationLoading must be used within NavigationLoadingProvider")
    }

    return startLoading
}
