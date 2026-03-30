import { useState } from 'react'
import { Terminal, LogOut, Plus, Code2, ChevronDown } from 'lucide-react'

export default function DashboardHeader({ user, onLogout, onAddNew }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const emailShort = user?.email?.split('@')[0] || 'User'

  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-xl border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shadow-glow-sm">
              <Terminal className="w-4.5 h-4.5 text-accent w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-textPrimary text-base">DSA Tracker</span>
              <span className="ml-2 text-xs text-textMuted bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
                Beta
              </span>
            </div>
          </div>

          {/* Center — quick stats hint (desktop only) */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-textMuted bg-background/60 border border-border/50 rounded-full px-4 py-2">
            <Code2 className="w-3.5 h-3.5 text-accent/70" />
            <span>Track patterns · Crush interviews</span>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Add button */}
            <button
              id="add-submission-btn"
              onClick={onAddNew}
              className="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm shadow-glow-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Log Question</span>
              <span className="sm:hidden">Add</span>
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 bg-background hover:bg-surfaceHover border border-border hover:border-slate-600 rounded-xl px-3 py-2 transition-all duration-200"
              >
                <div className="w-7 h-7 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center">
                  <span className="text-xs font-bold text-accent">{emailShort[0].toUpperCase()}</span>
                </div>
                <span className="hidden sm:block text-sm text-textSecondary max-w-32 truncate">
                  {emailShort}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-textMuted transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown */}
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 glass rounded-xl border border-border/80 shadow-card animate-fade-in z-50">
                  <div className="px-4 py-3 border-b border-border/50">
                    <p className="text-xs text-textMuted">Signed in as</p>
                    <p className="text-sm text-textPrimary font-medium truncate">{user?.email}</p>
                  </div>
                  <div className="p-1.5">
                    <button
                      onClick={() => { setMenuOpen(false); onLogout() }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Click-outside overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  )
}
