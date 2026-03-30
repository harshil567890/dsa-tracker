import { useEffect, useRef } from 'react'

const CODE_SNIPPETS = [
  'O(n log n)', 'BFS()', 'DFS()', 'dp[i][j]', 'left++', 'right--',
  'memo = {}', 'stack.pop()', 'heap.push()', 'visited.add()',
  'two pointers', 'sliding window', 'binary search', 'graph traversal',
  'O(1) space', 'recursion', 'backtrack()', 'ans.append()',
  '// AC ✓', 'return dp[n]', 'n = len(arr)', 'mid = l + r >> 1',
]

export default function AuthPage({ onAuth }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])

  useEffect(() => {
    const container = canvasRef.current
    if (!container) return

    const createParticle = () => {
      const span = document.createElement('span')
      span.className = 'particle'
      span.textContent = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)]
      span.style.left = Math.random() * 100 + '%'
      span.style.bottom = '-2rem'
      const duration = 15 + Math.random() * 20
      const delay = Math.random() * 10
      span.style.animation = `floatParticle ${duration}s ${delay}s linear infinite`
      span.style.fontSize = (10 + Math.random() * 4) + 'px'
      container.appendChild(span)
      particlesRef.current.push(span)
    }

    for (let i = 0; i < 18; i++) createParticle()

    return () => {
      particlesRef.current.forEach(p => p.remove())
      particlesRef.current = []
    }
  }, [])

  return (
    <div className="min-h-screen auth-gradient flex items-center justify-center relative overflow-hidden px-4">
      {/* Particle background */}
      <div ref={canvasRef} className="absolute inset-0 pointer-events-none overflow-hidden" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 bg-orange-500 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-5 bg-purple-500 blur-3xl pointer-events-none" />

      {/* Auth Card */}
      <AuthCard onAuth={onAuth} />
    </div>
  )
}

import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import { Code2, Zap, Lock, Mail, Eye, EyeOff, Terminal } from 'lucide-react'

function AuthCard({ onAuth }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signIn, signUp } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Please fill in all fields')
      return
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password)
        if (error) throw error
        toast.success('Welcome back! 🎉')
      } else {
        const { error } = await signUp(email, password)
        if (error) throw error
        toast.success('Account created! Check your email to confirm. ✨', { duration: 6000 })
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass rounded-2xl w-full max-w-md p-8 shadow-card animate-slide-up relative z-10">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
          <Terminal className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-textPrimary leading-tight">DSA Tracker</h1>
          <p className="text-xs text-textMuted">Pattern & Progress</p>
        </div>
      </div>

      {/* Mode toggle */}
      <div className="flex bg-background rounded-xl p-1 mb-8 gap-1">
        <button
          onClick={() => setMode('login')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
            mode === 'login'
              ? 'bg-accent text-white shadow-glow-sm'
              : 'text-textMuted hover:text-textSecondary'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setMode('signup')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
            mode === 'signup'
              ? 'bg-accent text-white shadow-glow-sm'
              : 'text-textMuted hover:text-textSecondary'
          }`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-textSecondary mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-textPrimary placeholder:text-textMuted text-sm input-focus hover:border-slate-600 transition-colors"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-textSecondary mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'signup' ? 'Min. 6 characters' : '••••••••'}
              required
              className="w-full bg-background border border-border rounded-xl pl-10 pr-12 py-3 text-textPrimary placeholder:text-textMuted text-sm input-focus hover:border-slate-600 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textMuted hover:text-textSecondary transition-colors"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2 shadow-glow-orange mt-2"
        >
          {loading ? (
            <LoadingSpinnerInline />
          ) : (
            <>
              <Zap className="w-4 h-4" />
              {mode === 'login' ? 'Login to Dashboard' : 'Create Account'}
            </>
          )}
        </button>
      </form>

      {/* Footer hint */}
      <p className="text-xs text-textMuted text-center mt-6">
        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <button
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="text-accent hover:underline font-medium"
        >
          {mode === 'login' ? 'Sign up' : 'Log in'}
        </button>
      </p>

      {/* Decorative footer */}
      <div className="mt-8 pt-6 border-t border-border/50 flex items-center gap-2 text-xs text-textMuted">
        <Code2 className="w-3.5 h-3.5 text-accent/60" />
        <span>Track patterns • Visualize progress • Ace interviews</span>
      </div>
    </div>
  )
}

function LoadingSpinnerInline() {
  return (
    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}
