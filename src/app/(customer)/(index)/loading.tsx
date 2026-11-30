export default function Loading() {
    return (
        <main
            aria-busy="true"
            aria-label="Loading page"
            className="min-h-screen bg-[#F8FAFD] py-6"
        >
            <div className="container mx-auto max-w-[1130px] animate-pulse">
                <div className="h-20 rounded-3xl bg-[#0D5CD7]/20" />
                <div className="mt-10 h-10 w-2/3 rounded-lg bg-slate-200 sm:w-1/3" />
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 8 }, (_, index) => (
                        <div
                            key={index}
                            className="h-48 rounded-2xl border border-slate-200 bg-white"
                        />
                    ))}
                </div>
            </div>
        </main>
    )
}
