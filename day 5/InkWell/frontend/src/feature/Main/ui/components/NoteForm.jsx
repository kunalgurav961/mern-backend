import { Edit2Icon, Plus } from 'lucide-react'

const NoteForm = ({ formRef, register, handleSubmit, onAddNoteSubmit, errors, isEditing, onUpdateNoteSubmit }) => {
  
  console.log(isEditing)

  return (
    <form
      ref={formRef}
      onSubmit={isEditing ? handleSubmit(onUpdateNoteSubmit) : handleSubmit(onAddNoteSubmit)}
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">New note</h2>
        <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-700">
          Draft
        </span>
      </div>

      <input
        {...register('title', {
          required: 'Title is required',
          minLength: { value: 5, message: 'Title must be at least 5 characters' },
          maxLength: { value: 100, message: 'Title cannot exceed 100 characters' },
        })}
        placeholder="Title"
        maxLength={100}
        className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
      />
      {errors?.title && <p className="mt-1 text-xs text-rose-500">{errors.title.message}</p>}

      <div className="mb-3" />
      <textarea
        {...register('note', {
          required: 'Note content is required',
          validate: (value) => value.trim() !== '' || 'Note content is required',
          maxLength: { value: 5000, message: 'Note cannot exceed 5000 characters' },
        })}
        placeholder="Write something..."
        rows={6}
        maxLength={5000}
        className="w-full resize-none rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
      />
      {errors?.note && <p className="mt-1 text-xs text-rose-500">{errors.note.message}</p>}

      <button
        type="submit"
        className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-500 to-rose-400 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90 active:scale-[0.98]"
      >
        {
          isEditing ?
            (
              <span className='flex gap-2 items-center justify-items-center'><Edit2Icon size={16} /> Edit Note</span>
            )
            :
            (


              <span className='flex gap-2 items-center justify-items-center'><Plus size={16} /> Add note</span>
            )
        }
      </button>
    </form>
  )
}

export default NoteForm
