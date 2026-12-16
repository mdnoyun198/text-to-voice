import React from 'react'

function SearchBar() {
    return (
        <>
            {/* Search + filter */}
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:max-w-sm">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-theme-gray" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by title or text"
                        className="w-full rounded-xl border border-theme-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-theme-gray/60 focus:border-theme focus:ring-2 focus:ring-theme/20"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                    {filters.map((f) => {
                        const active = filter === f.value;
                        return (
                            <button
                                key={f.value}
                                type="button"
                                onClick={() => setFilter(f.value)}
                                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${active
                                        ? "border-theme/30 bg-theme/10 font-medium text-theme"
                                        : "border-theme-border text-theme-gray hover:bg-theme/5 hover:text-theme"
                                    }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>
            </div>

        </>
    )
}

export default SearchBar
