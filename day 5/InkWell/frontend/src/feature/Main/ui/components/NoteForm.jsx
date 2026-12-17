import { useState } from 'react'
import { Plus, Check, X } from 'lucide-react'

const TITLE_MIN = 5

const NoteForm = ({ editingNote, onSubmit, onCancel }) => {
  // MainApp gives this form a new `key` when editing starts or stops,
  // so React remounts it and these start values are read again.
  const [title, setTitle] = useState(editingNote?.title ?? '')
  const [note, setNote] = useState(editingNote?.note ?? '')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim().length < TITLE_MIN) {
      return setError(`Title must be at least ${TITLE_MIN} characters`)
    }
    if (!note.trim()) return setError('Note content is required')

    onSubmit({ title: title.trim(), note: note.trim() })
    setTitle('')
    setNote('')
    setError('')
  }

  const isEditing = Boolean(editingNote)

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">{isEditing ? 'Edit note' : 'New note'}</h2>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isEditing ? 'bg-amber-100 text-amber-700' : 'bg-violet-100 text-violet-700'
          }`}
        >
          {isEditing ? 'Editing' : 'Draft'}
        </span>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        maxLength={100}
        className="mb-3 w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
      />
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write something..."
        rows={6}
        maxLength={5000}
        className="w-full resize-none rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
      />

      {error && <p className="mt-2 text-xs text-rose-500">{error}</p>}

      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-500 to-rose-400 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90 active:scale-[0.98]"
        >
          {isEditing ? <Check size={16} /> : <Plus size={16} />}
          {isEditing ? 'Save changes' : 'Add note'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="grid place-items-center rounded-xl border border-stone-200 px-3 text-stone-500 transition hover:bg-stone-100"
            aria-label="Cancel editing"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </form>
  )
}

export default NoteForm
