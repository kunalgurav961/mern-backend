// Full class names are written out so Tailwind can find them when it scans the code.
export const NOTE_COLORS = [
  { card: 'bg-amber-50 border-amber-200', dot: 'bg-amber-400', ring: 'hover:ring-amber-200' },
  { card: 'bg-rose-50 border-rose-200', dot: 'bg-rose-400', ring: 'hover:ring-rose-200' },
  { card: 'bg-sky-50 border-sky-200', dot: 'bg-sky-400', ring: 'hover:ring-sky-200' },
  { card: 'bg-emerald-50 border-emerald-200', dot: 'bg-emerald-400', ring: 'hover:ring-emerald-200' },
  { card: 'bg-violet-50 border-violet-200', dot: 'bg-violet-400', ring: 'hover:ring-violet-200' },
]

export const getNoteColor = (index) => NOTE_COLORS[index % NOTE_COLORS.length]
