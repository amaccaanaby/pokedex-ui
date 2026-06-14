
export default function Pagination({ page, setPage, data }: { page: number; setPage: React.Dispatch<React.SetStateAction<number>>; data: { count: number } }) {
    return (
        <>
            <div className="flex justify-center gap-3 mt-4">
                <button
                    onClick={() => { setPage(p => Math.max(0, p - 1)); }}
                    disabled={page === 0}
                    className="relative font-mono font-bold text-sm border-2 border-black px-6 py-2 bg-white cursor-pointer hover:bg-amber-50 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    PREV
                    <div className="absolute bg-amber-300 inset-0 translate-x-1 translate-y-1 -z-10 border border-black"></div>
                </button>
                <div className="font-mono font-bold text-sm border-2 border-black px-4 py-2 bg-black text-white">
                    {page + 1} / {Math.ceil(data.count / 12)}
                </div>
                <button
                    onClick={() => { setPage(p => p + 1); }}
                    disabled={page >= Math.ceil(data.count / 12) - 1}
                    className="relative font-mono font-bold text-sm border-2 border-black px-6 py-2 bg-white cursor-pointer hover:bg-amber-50 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    NEXT
                    <div className="absolute bg-amber-300 inset-0 translate-x-1 translate-y-1 -z-10 border border-black"></div>
                </button>
            </div>
        </>
    )
}
