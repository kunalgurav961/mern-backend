import { NotebookPen } from 'lucide-react'

const EmptyState = ({ searching }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-200 bg-white/50 px-6 py-16 text-center">
      <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-violet-100 text-violet-500">
        <NotebookPen size={22} />
      </span>
      <h3 className="font-semibold">{searching ? 'No matching notes' : 'No notes yet'}</h3>
      <p className="mt-1 text-sm text-stone-500">
        {searching ? 'Try a different search.' : 'Write your first note to get started.'}
      </p>
    </div>
  )
}

export default EmptyState
