import useNotesHook from '../../hooks/useNotesHook.jsx'
import Navbar from '../components/Navbar.jsx'
import NotesGrid from '../components/NotesGrid.jsx'

const MainApp = () => {
    const { notes, filteredNotes, isLoading, search, setSearch } = useNotesHook()

    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* soft colour glows in the background */}
            <div className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-violet-200/40 blur-3xl" />
            <div className="pointer-events-none absolute top-40 -right-32 size-96 rounded-full bg-rose-200/40 blur-3xl" />

            <Navbar search={search} onSearch={setSearch} />

            <main className="relative mx-auto max-w-6xl px-6 py-10">
                {isLoading ? (
                    <p className="text-sm text-stone-500">Loading notes...</p>
                ) : (
                    <NotesGrid
                        notes={filteredNotes}
                        totalCount={notes.length}
                        searching={Boolean(search.trim())}
                    />
                )}
            </main>
        </div>
    )
}

export default MainApp
