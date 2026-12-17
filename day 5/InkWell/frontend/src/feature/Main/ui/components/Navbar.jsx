import { Feather, Search } from 'lucide-react'

const Navbar = ({ search, onSearch }) => {
  return (
    <header className="sticky top-0 z-10 border-b border-stone-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-rose-400 text-white shadow-sm">
            <Feather size={18} />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            Ink<span className="text-violet-500">Well</span>
          </span>
        </div>

        <label className="flex w-full max-w-xs items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm focus-within:border-violet-300 focus-within:ring-2 focus-within:ring-violet-100">
          <Search size={16} className="text-stone-400" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full bg-transparent outline-none placeholder:text-stone-400"
          />
        </label>
      </div>
    </header>
  )
}

export default Navbar
