import { X, ExternalLink, Calendar, Tag, Zap, Image as ImageIcon, Code2 } from 'lucide-react'

const DIFFICULTY_STYLES = {
  Easy: 'badge-easy',
  Medium: 'badge-medium',
  Hard: 'badge-hard',
}

export default function SubmissionDetailModal({ submission: s, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end modal-overlay animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="h-full w-full max-w-2xl bg-surface border-l border-border shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border/60 bg-background/40 flex-shrink-0">
          <div className="min-w-0 pr-4">
            <h2 className="text-lg font-bold text-textPrimary leading-tight truncate">{s.title}</h2>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${DIFFICULTY_STYLES[s.difficulty]}`}>
                {s.difficulty}
              </span>
              <span className="pattern-tag">{s.pattern}</span>
              {s.problem_url && (
                <a
                  href={s.problem_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-accent hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  Problem Link
                </a>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-8 h-8 rounded-lg hover:bg-surfaceHover flex items-center justify-center text-textMuted hover:text-textSecondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Meta info */}
        <div className="px-6 py-3 border-b border-border/30 bg-background/20 flex items-center gap-4 text-xs text-textMuted flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(s.created_at).toLocaleDateString('en-US', {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            })}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Code snippet */}
          {s.code ? (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Code2 className="w-4 h-4 text-accent" />
                <h3 className="text-sm font-semibold text-textSecondary">Solution Code</h3>
              </div>
              <div className="relative bg-background rounded-xl border border-border/80 overflow-hidden">
                {/* Code header bar */}
                <div className="flex items-center gap-2 px-4 py-2.5 bg-border/20 border-b border-border/50">
                  <div className="flex gap-1.5">
                    {['bg-red-500', 'bg-yellow-500', 'bg-green-500'].map((c, i) => (
                      <span key={i} className={`w-2.5 h-2.5 rounded-full ${c} opacity-70`} />
                    ))}
                  </div>
                  <span className="text-xs text-textMuted ml-2 font-mono">{s.title.toLowerCase().replace(/\s+/g, '-')}.py</span>
                </div>
                <pre className="code-area p-4 text-textSecondary text-sm overflow-x-auto whitespace-pre-wrap break-words max-h-80">
                  <code>{s.code}</code>
                </pre>
              </div>
            </div>
          ) : (
            <p className="text-sm text-textMuted italic">No code snippet saved.</p>
          )}

          {/* Screenshot */}
          {s.screenshot_url ? (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ImageIcon className="w-4 h-4 text-success" />
                <h3 className="text-sm font-semibold text-textSecondary">Success Screenshot</h3>
              </div>
              <div className="rounded-xl overflow-hidden border border-border/60 bg-background">
                <img
                  src={s.screenshot_url}
                  alt="Success screenshot"
                  className="w-full object-contain max-h-96"
                  loading="lazy"
                />
              </div>
              <a
                href={s.screenshot_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                Open full image
              </a>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 py-8 text-center border border-dashed border-border/50 rounded-xl">
              <ImageIcon className="w-8 h-8 text-textMuted/40" />
              <p className="text-sm text-textMuted">No screenshot uploaded.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
