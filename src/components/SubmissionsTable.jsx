import { useState } from 'react'
import {
  ExternalLink, Eye, Trash2, ChevronUp, ChevronDown,
  Search, Filter, Calendar, Code2, Tag, X
} from 'lucide-react'
import SubmissionDetailModal from './SubmissionDetailModal'

const DIFFICULTY_STYLES = {
  Easy: 'badge-easy',
  Medium: 'badge-medium',
  Hard: 'badge-hard',
}

function SkeletonRow() {
  return (
    <tr>
      {[120, 200, 140, 80, 80].map((w, i) => (
        <td key={i} className="px-4 py-4">
          <div className="skeleton h-4 rounded" style={{ width: w }} />
        </td>
      ))}
    </tr>
  )
}

export default function SubmissionsTable({ submissions, loading, onDelete }) {
  const [search, setSearch] = useState('')
  const [filterDifficulty, setFilterDifficulty] = useState('All')
  const [filterPattern, setFilterPattern] = useState('All')
  const [sortField, setSortField] = useState('created_at')
  const [sortDir, setSortDir] = useState('desc')
  const [viewItem, setViewItem] = useState(null)

  const patterns = ['All', ...new Set(submissions.map(s => s.pattern))]

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }

  const filtered = submissions
    .filter(s => {
      const q = search.toLowerCase()
      const matchSearch = s.title.toLowerCase().includes(q) ||
        s.pattern.toLowerCase().includes(q)
      const matchDiff = filterDifficulty === 'All' || s.difficulty === filterDifficulty
      const matchPat = filterPattern === 'All' || s.pattern === filterPattern
      return matchSearch && matchDiff && matchPat
    })
    .sort((a, b) => {
      let aVal = a[sortField]
      let bVal = b[sortField]
      if (sortField === 'created_at') {
        aVal = new Date(aVal).getTime()
        bVal = new Date(bVal).getTime()
      } else {
        aVal = (aVal || '').toLowerCase()
        bVal = (bVal || '').toLowerCase()
      }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
      return 0
    })

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronUp className="w-3.5 h-3.5 text-textMuted/40" />
    return sortDir === 'asc'
      ? <ChevronUp className="w-3.5 h-3.5 text-accent" />
      : <ChevronDown className="w-3.5 h-3.5 text-accent" />
  }

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden animate-slide-up">
      {/* Table header / filters */}
      <div className="p-4 border-b border-border/60 flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
          <input
            type="text"
            placeholder="Search by title or pattern…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-background border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm text-textPrimary placeholder:text-textMuted input-focus"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted hover:text-textSecondary">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Difficulty filter */}
        <select
          value={filterDifficulty}
          onChange={e => setFilterDifficulty(e.target.value)}
          className="bg-background border border-border rounded-xl px-3 py-2.5 text-sm text-textSecondary input-focus min-w-32"
        >
          {['All', 'Easy', 'Medium', 'Hard'].map(d => (
            <option key={d} value={d}>{d === 'All' ? 'All Difficulties' : d}</option>
          ))}
        </select>

        {/* Pattern filter */}
        <select
          value={filterPattern}
          onChange={e => setFilterPattern(e.target.value)}
          className="bg-background border border-border rounded-xl px-3 py-2.5 text-sm text-textSecondary input-focus min-w-36"
        >
          {patterns.map(p => (
            <option key={p} value={p}>{p === 'All' ? 'All Patterns' : p}</option>
          ))}
        </select>
      </div>

      {/* Results count */}
      {!loading && (
        <div className="px-4 py-2 bg-background/30 border-b border-border/30 flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-textMuted" />
          <span className="text-xs text-textMuted">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            {search || filterDifficulty !== 'All' || filterPattern !== 'All' ? ' (filtered)' : ''}
          </span>
        </div>
      )}

      {/* Table */}
      <div className="table-wrapper">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-border/60">
              {[
                { label: 'Date', field: 'created_at', icon: Calendar },
                { label: 'Question Title', field: 'title', icon: Code2 },
                { label: 'Pattern', field: 'pattern', icon: Tag },
                { label: 'Difficulty', field: 'difficulty', icon: null },
                { label: 'Actions', field: null, icon: null },
              ].map(({ label, field, icon: Icon }) => (
                <th
                  key={label}
                  onClick={() => field && handleSort(field)}
                  className={`px-4 py-3 text-left text-xs font-semibold text-textMuted uppercase tracking-wider
                    ${field ? 'cursor-pointer hover:text-textSecondary select-none' : ''}`}
                >
                  <div className="flex items-center gap-1.5">
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    {label}
                    {field && <SortIcon field={field} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-textMuted text-sm">
                  No submissions match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((s, idx) => (
                <tr
                  key={s.id}
                  className="table-row-hover animate-fade-in"
                  style={{ animationDelay: `${idx * 30}ms` }}
                >
                  {/* Date */}
                  <td className="px-4 py-3.5 text-xs text-textMuted whitespace-nowrap">
                    {new Date(s.created_at).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric'
                    })}
                  </td>

                  {/* Title */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-textPrimary hover:text-accent transition-colors line-clamp-1">
                        {s.title}
                      </span>
                      {s.problem_url && (
                        <a
                          href={s.problem_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-textMuted hover:text-accent transition-colors flex-shrink-0"
                          data-tooltip="Open problem"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </td>

                  {/* Pattern */}
                  <td className="px-4 py-3.5">
                    <span className="pattern-tag whitespace-nowrap">{s.pattern}</span>
                  </td>

                  {/* Difficulty */}
                  <td className="px-4 py-3.5">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${DIFFICULTY_STYLES[s.difficulty]}`}>
                      {s.difficulty}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <button
                        id={`view-submission-${s.id}`}
                        onClick={() => setViewItem(s)}
                        className="flex items-center gap-1.5 text-xs text-accent hover:text-accentHover bg-accent/10 hover:bg-accent/20 border border-accent/20 px-2.5 py-1.5 rounded-lg transition-all duration-150"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </button>
                      <button
                        onClick={() => onDelete(s.id)}
                        className="flex items-center gap-1 text-xs text-red-400/70 hover:text-red-400 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/20 p-1.5 rounded-lg transition-all duration-150"
                        data-tooltip="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {viewItem && (
        <SubmissionDetailModal
          submission={viewItem}
          onClose={() => setViewItem(null)}
        />
      )}
    </div>
  )
}
