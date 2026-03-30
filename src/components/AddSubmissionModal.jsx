import { useState, useRef } from 'react'
import toast from 'react-hot-toast'
import {
  X, Upload, Link2, Tag, BarChart2, Code2,
  FileImage, CheckCircle, Loader2
} from 'lucide-react'

const PATTERNS = [
  'Arrays',
  'Strings',
  'Sliding Window',
  'Two Pointers',
  'Binary Search',
  'Dynamic Programming',
  'Graphs',
  'Trees',
  'Linked Lists',
  'Stack & Queue',
  'Greedy',
  'Backtracking',
  'Bit Manipulation',
  'Math',
]

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

const DIFFICULTY_STYLES = {
  Easy: 'text-easy border-easy/50 bg-easy/10',
  Medium: 'text-medium border-medium/50 bg-medium/10',
  Hard: 'text-hard border-hard/50 bg-hard/10',
}

const DEFAULT_FORM = {
  title: '',
  problemUrl: '',
  pattern: '',
  difficulty: '',
  code: '',
}

export default function AddSubmissionModal({ onClose, onAdd }) {
  const [form, setForm] = useState(DEFAULT_FORM)
  const [file, setFile] = useState(null)
  const [filePreview, setFilePreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFile = (f) => {
    if (!f) return
    if (!f.type.startsWith('image/')) {
      toast.error('Only image files are allowed'); return
    }
    if (f.size > 5 * 1024 * 1024) {
      toast.error('File too large. Max 5MB'); return
    }
    setFile(f)
    setFilePreview(URL.createObjectURL(f))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    handleFile(f)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) { toast.error('Question title is required'); return }
    if (!form.pattern) { toast.error('Please select a pattern category'); return }
    if (!form.difficulty) { toast.error('Please select a difficulty'); return }

    setLoading(true)
    try {
      await onAdd(form, file)
      toast.success('🎉 Submission logged successfully!')
      onClose()
    } catch (err) {
      toast.error(err.message || 'Failed to save submission')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center modal-overlay p-4 animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && !loading && onClose()}
    >
      <div className="bg-surface border border-border rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl animate-slide-up">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border/60 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
              <Code2 className="w-4.5 h-4.5 text-accent w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-textPrimary">Log New Submission</h2>
              <p className="text-xs text-textMuted">Record your solved DSA problem</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="w-8 h-8 rounded-lg hover:bg-surfaceHover flex items-center justify-center text-textMuted hover:text-textSecondary transition-colors disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable form body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1">
          <div className="p-6 space-y-5">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1.5">
                Question Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Longest Substring Without Repeating Characters"
                required
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-textPrimary placeholder:text-textMuted input-focus"
              />
            </div>

            {/* Problem URL */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5" />
                  Problem Link (optional)
                </div>
              </label>
              <input
                type="url"
                name="problemUrl"
                value={form.problemUrl}
                onChange={handleChange}
                placeholder="https://leetcode.com/problems/..."
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-textPrimary placeholder:text-textMuted input-focus"
              />
            </div>

            {/* Pattern + Difficulty */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Pattern */}
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    Pattern Category <span className="text-red-400">*</span>
                  </div>
                </label>
                <select
                  name="pattern"
                  value={form.pattern}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-textPrimary input-focus appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select pattern…</option>
                  {PATTERNS.map(p => (
                    <option key={p} value={p} className="bg-surface">{p}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5" />
                    Difficulty <span className="text-red-400">*</span>
                  </div>
                </label>
                <div className="flex gap-2">
                  {DIFFICULTIES.map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, difficulty: d }))}
                      className={`flex-1 py-3 rounded-xl text-sm font-semibold border transition-all duration-150 ${
                        form.difficulty === d
                          ? DIFFICULTY_STYLES[d]
                          : 'border-border text-textMuted hover:border-slate-600 bg-background'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Code snippet */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5" />
                  Solution Code (optional)
                </div>
              </label>
              <div className="rounded-xl overflow-hidden border border-border bg-background focus-within:border-accent/60 focus-within:ring-2 focus-within:ring-accent/20 transition-all">
                <div className="flex items-center gap-2 px-4 py-2 bg-border/20 border-b border-border/50">
                  {['bg-red-500', 'bg-yellow-500', 'bg-green-500'].map((c, i) => (
                    <span key={i} className={`w-2.5 h-2.5 rounded-full ${c} opacity-60`} />
                  ))}
                  <span className="text-xs text-textMuted ml-1 font-mono">solution.py</span>
                </div>
                <textarea
                  name="code"
                  value={form.code}
                  onChange={handleChange}
                  placeholder="# Paste your solution here&#10;def solution():&#10;    pass"
                  rows={7}
                  className="code-area w-full bg-transparent px-4 py-3 text-textSecondary placeholder:text-textMuted/50 outline-none block"
                />
              </div>
            </div>

            {/* Screenshot upload */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1.5">
                <div className="flex items-center gap-1.5">
                  <FileImage className="w-3.5 h-3.5" />
                  Success Screenshot (optional)
                </div>
              </label>

              {filePreview ? (
                <div className="relative rounded-xl overflow-hidden border border-success/30 bg-success/5">
                  <img src={filePreview} alt="Preview" className="w-full max-h-40 object-cover" />
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => { setFile(null); setFilePreview(null) }}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="absolute top-2 right-2 bg-success/90 rounded-full p-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
              ) : (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileRef.current?.click()}
                  className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer transition-all duration-200 ${
                    dragOver
                      ? 'border-accent bg-accent/10'
                      : 'border-border/60 hover:border-accent/50 hover:bg-accent/5'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center">
                    <Upload className="w-5 h-5 text-textMuted" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-textSecondary font-medium">
                      {dragOver ? 'Drop to upload' : 'Click or drag & drop'}
                    </p>
                    <p className="text-xs text-textMuted mt-1">PNG, JPG, WebP up to 5MB</p>
                  </div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={e => handleFile(e.target.files[0])}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 flex gap-3 px-6 py-4 border-t border-border/60 bg-surface/95 backdrop-blur">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 py-3 rounded-xl border border-border text-textMuted hover:text-textSecondary hover:border-slate-600 text-sm font-medium transition-all disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="submit-submission-btn"
              disabled={loading}
              className="flex-1 btn-primary py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-glow-orange"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Save Submission
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
