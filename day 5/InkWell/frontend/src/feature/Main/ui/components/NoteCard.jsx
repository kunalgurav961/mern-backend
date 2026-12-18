import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { getNoteColor } from './noteColors.js'

// how long the delete animation runs, in ms (keep in sync with duration-300 below)
const REMOVE_DURATION = 300

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

const NoteCard = ({ note, index, isActive, onEdit, onDelete }) => {
  const color = getNoteColor(index)
  const [isRemoving, setIsRemoving] = useState(false)

  // play the fade-out / scale-down first, then delete
  const handleDelete = () => {
    setIsRemoving(true)
    setTimeout(() => onDelete(note._id), REMOVE_DURATION)
  }

  return (
    <article
      className={`group flex flex-col rounded-2xl border p-5 transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md hover:ring-4 ${color.card} ${color.ring} ${
        isActive ? 'ring-4 ring-violet-200' : ''
      } ${isRemoving ? 'pointer-events-none scale-90 opacity-0' : 'scale-100 opacity-100'}`}
    >
      <div className="mb-2 flex items-start gap-2">
        <span className={`mt-1.5 size-2 shrink-0 rounded-full ${color.dot}`} />
        <h3 className="font-semibold leading-snug">{note.title}</h3>
      </div>

      <p className="mb-4 line-clamp-5 whitespace-pre-line text-sm text-stone-600">{note.note}</p>

      <div className="mt-auto flex items-center justify-between">
        <time className="text-xs text-stone-400">{formatDate(note.createdAt)}</time>
        {/* buttons show only when the page passes edit/delete handlers */}
        {onEdit && onDelete && (
        <div className="flex gap-1 opacity-60 transition group-hover:opacity-100">
          <button
            onClick={() => onEdit(note)}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-white hover:text-violet-600"
            aria-label="Edit note"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={handleDelete}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-white hover:text-rose-600"
            aria-label="Delete note"
          >
            <Trash2 size={15} />
          </button>
        </div>
        )}
      </div>
    </article>
  )
}

export default NoteCard
