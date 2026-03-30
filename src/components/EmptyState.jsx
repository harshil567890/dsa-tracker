import { Terminal, Plus, Code2 } from 'lucide-react'

export default function EmptyState({ onAddNew }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center animate-fade-in">
      {/* Developer SVG illustration */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-3xl bg-surface border border-border/80 flex items-center justify-center shadow-card relative overflow-hidden animate-float">
          {/* Terminal window decoration */}
          <div className="absolute inset-0 flex flex-col">
            <div className="h-6 bg-border/30 border-b border-border/50 flex items-center px-3 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/70" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/70" />
              <span className="w-2 h-2 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 p-2">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-accent/70 font-mono text-[8px]">$</span>
                  <div className="h-1.5 bg-accent/30 rounded w-16" />
                </div>
                <div className="h-1.5 bg-slate-700/60 rounded w-12 ml-3" />
                <div className="h-1.5 bg-slate-700/40 rounded w-20 ml-3" />
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-accent/70 font-mono text-[8px]">$</span>
                  <div className="h-1.5 bg-accent/20 rounded w-8 animate-pulse" />
                  <span className="w-1 h-2.5 bg-accent/60 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating tag badges */}
        <div className="absolute -top-4 -right-6 pattern-tag text-[10px] rotate-12 shadow-card">
          Sliding Window
        </div>
        <div className="absolute -bottom-3 -left-8 badge-easy text-[10px] px-2 py-0.5 rounded-full -rotate-6 shadow-card">
          Easy ✓
        </div>
        <div className="absolute top-2 -left-10 badge-medium text-[10px] px-2 py-0.5 rounded-full -rotate-3 shadow-card">
          Medium
        </div>
      </div>

      {/* Text content */}
      <h2 className="text-2xl font-bold text-textPrimary mb-3">
        No questions logged yet
      </h2>
      <p className="text-textMuted text-sm max-w-md leading-relaxed mb-2">
        Start tracking your DSA journey! Log your solved problems to visualize patterns,
        monitor progress by difficulty, and build your personal interview playbook.
      </p>

      {/* Feature hints */}
      <div className="grid grid-cols-3 gap-3 mb-8 mt-4">
        {[
          { icon: Terminal, label: 'Code Snippets', color: 'text-accent' },
          { icon: Code2, label: 'Pattern Tags', color: 'text-purple-400' },
          { icon: Plus, label: 'Screenshots', color: 'text-success' },
        ].map(({ icon: Icon, label, color }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 bg-surface border border-border/60 rounded-xl p-3"
          >
            <Icon className={`w-5 h-5 ${color}`} />
            <span className="text-xs text-textMuted">{label}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        id="empty-state-add-btn"
        onClick={onAddNew}
        className="btn-primary flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm shadow-glow-orange"
      >
        <Plus className="w-4 h-4" />
        Log Your First Question
      </button>

      {/* Tip */}
      <p className="text-xs text-textMuted mt-6 flex items-center gap-1.5">
        <Terminal className="w-3 h-3" />
        Tip: Add your code, set the pattern, and upload a success screenshot!
      </p>
    </div>
  )
}
