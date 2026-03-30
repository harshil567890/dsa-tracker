import { useEffect, useState } from 'react'
import { CheckCircle, TrendingUp, Flame, Zap, BarChart2 } from 'lucide-react'

const PATTERN_COLORS = {
  'Arrays': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Strings': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Sliding Window': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  'Two Pointers': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  'Dynamic Programming': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Graphs': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Trees': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
}

function AnimatedCounter({ value, duration = 800 }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let start = 0
    const end = value
    if (end === 0) { setDisplay(0); return }
    const step = Math.ceil(end / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setDisplay(end); clearInterval(timer) }
      else setDisplay(start)
    }, 16)
    return () => clearInterval(timer)
  }, [value, duration])

  return <span>{display}</span>
}

function StatCard({ label, value, icon: Icon, color, bgColor, borderColor, barColor, total, delay = 0 }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0
  return (
    <div
      className="bg-surface border border-border rounded-2xl p-5 hover:border-slate-600 transition-all duration-200 hover:shadow-card animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-textMuted uppercase tracking-wider font-medium mb-1">{label}</p>
          <p className={`text-3xl font-bold ${color}`}>
            <AnimatedCounter value={value} />
          </p>
        </div>
        <div className={`w-10 h-10 rounded-xl ${bgColor} border ${borderColor} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-textMuted mt-2">{pct}% of total</p>
    </div>
  )
}

export default function ProgressSummary({ stats, submissions }) {
  const topPatterns = Object.entries(stats.patterns || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Total card */}
      <div className="bg-gradient-to-r from-accent/10 via-surface to-surface border border-accent/20 rounded-2xl p-6 flex items-center gap-5 animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center shadow-glow-orange flex-shrink-0">
          <TrendingUp className="w-7 h-7 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-textMuted uppercase tracking-wider font-medium">Total Questions Solved</p>
          <p className="text-5xl font-bold text-textPrimary glow-text leading-tight">
            <AnimatedCounter value={stats.total} />
          </p>
        </div>
        <div className="hidden sm:flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-easy inline-block" />
            <span className="text-textMuted">Easy: <span className="text-easy font-semibold">{stats.easy}</span></span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-medium inline-block" />
            <span className="text-textMuted">Med: <span className="text-medium font-semibold">{stats.medium}</span></span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-hard inline-block" />
            <span className="text-textMuted">Hard: <span className="text-hard font-semibold">{stats.hard}</span></span>
          </div>
        </div>
      </div>

      {/* Difficulty breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Easy" value={stats.easy} icon={CheckCircle} total={stats.total}
          color="text-easy" bgColor="bg-easy/10" borderColor="border-easy/30" barColor="bg-easy"
          delay={50}
        />
        <StatCard
          label="Medium" value={stats.medium} icon={Flame} total={stats.total}
          color="text-medium" bgColor="bg-medium/10" borderColor="border-medium/30" barColor="bg-medium"
          delay={100}
        />
        <StatCard
          label="Hard" value={stats.hard} icon={Zap} total={stats.total}
          color="text-hard" bgColor="bg-hard/10" borderColor="border-hard/30" barColor="bg-hard"
          delay={150}
        />
      </div>

      {/* Pattern breakdown */}
      {topPatterns.length > 0 && (
        <div className="bg-surface border border-border rounded-2xl p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4 text-accent" />
            <h3 className="text-sm font-semibold text-textSecondary">Pattern Breakdown</h3>
          </div>
          <div className="space-y-3">
            {topPatterns.map(([pattern, count]) => {
              const pct = Math.round((count / stats.total) * 100)
              const colorClass = PATTERN_COLORS[pattern] || 'bg-slate-500/20 text-slate-400 border-slate-500/30'
              return (
                <div key={pattern} className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${colorClass} w-36 truncate flex-shrink-0 text-center`}>
                    {pattern}
                  </span>
                  <div className="flex-1 progress-bar">
                    <div
                      className="progress-fill bg-accent/70"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-textMuted w-8 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
