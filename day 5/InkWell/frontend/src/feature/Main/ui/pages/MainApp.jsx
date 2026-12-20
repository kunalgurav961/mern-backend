import useNotesHook from '../../hooks/useNotesHook.jsx'
import Navbar from '../components/Navbar.jsx'
import NotesGrid from '../components/NotesGrid.jsx'
import NoteForm from '../components/NoteForm.jsx'

const MainApp = () => {
    const { notes, filteredNotes, isLoading, search, setSearch, register, handleSubmit, onAddNoteSubmit, errors, onEditNote, onDeleteNote, formRef, isEditing, onUpdateNoteSubmit } = useNotesHook()

    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* soft colour glows in the background */}
            <div className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-violet-200/40 blur-3xl" />
            <div className="pointer-events-none absolute top-40 -right-32 size-96 rounded-full bg-rose-200/40 blur-3xl" />

            <Navbar search={search} onSearch={setSearch} />

            <main className="relative mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[320px_1fr]">
                <aside className="lg:sticky lg:top-24 lg:self-start">
                    {/* TODO: wire onSubmit / onCancel to the store */}
                    <NoteForm formRef={formRef} search={search} register={register} setSearch={setSearch} handleSubmit={handleSubmit} onAddNoteSubmit={onAddNoteSubmit} errors={errors} isEditing={isEditing}  onUpdateNoteSubmit={onUpdateNoteSubmit} />
                </aside>

                <section>
                    {isLoading ? (
                        <p className="text-sm text-stone-500">Loading notes...</p>
                    ) : (
                        <NotesGrid
                            notes={filteredNotes}
                            totalCount={notes.length}
                            searching={Boolean(search.trim())}
                            onEdit={onEditNote}
                            onDelete={onDeleteNote}
                        />
                    )}
                </section>
            </main>
        </div>
    )
}

export default MainApp
