import NoteCard from './NoteCard.jsx'
import EmptyState from './EmptyState.jsx'

const NotesGrid = ({ notes, totalCount, searching, editingId, onEdit, onDelete }) => {
  return (
    <section>
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Your notes</h2>
        <span className="rounded-full bg-stone-200/70 px-2.5 py-0.5 text-xs font-medium text-stone-600">
          {searching ? `${notes.length} of ${totalCount}` : totalCount}
        </span>
      </div>

      {notes.length === 0 ? (
        <EmptyState searching={searching} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {notes.map((note, index) => (
            <NoteCard 
              key={note._id}
              note={note}
              index={index}
              isActive={note._id === editingId}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default NotesGrid
