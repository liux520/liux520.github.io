'use client'

import { useState, type ReactNode } from 'react'

interface Entry {
  id: string
  type: 'journal' | 'conference'
  content: ReactNode
}

export default function PublicationFilter({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<'all' | Entry['type']>('all')
  const filters = ['all', 'journal', 'conference'] as const
  const count = (type: typeof filter) => entries.filter(entry => type === 'all' || entry.type === type).length

  return (
    <div>
      <div role="group" aria-label="Filter publications" className="mb-8 flex flex-wrap gap-3">
        {filters.map(type => (
          <button key={type} type="button" aria-pressed={filter === type}
            onClick={() => setFilter(type)}
            className={`rounded-full px-6 py-2 font-medium transition-colors ${
              filter === type
                ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}>
            {type.charAt(0).toUpperCase() + type.slice(1)} ({count(type)})
          </button>
        ))}
      </div>
      <div className="space-y-6">
        {entries.filter(entry => filter === 'all' || entry.type === filter).map(entry => (
          <div key={entry.id}>{entry.content}</div>
        ))}
      </div>
    </div>
  )
}
