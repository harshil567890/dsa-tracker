import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import { useSubmissions } from '../hooks/useSubmissions'
import DashboardHeader from '../components/DashboardHeader'
import ProgressSummary from '../components/ProgressSummary'
import SubmissionsTable from '../components/SubmissionsTable'
import EmptyState from '../components/EmptyState'
import AddSubmissionModal from '../components/AddSubmissionModal'
import LoadingSpinner from '../components/LoadingSpinner'
import { Database, RefreshCw } from 'lucide-react'

export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const { submissions, loading, error, stats, addSubmission, deleteSubmission, refetch } = useSubmissions(user?.id)
  const [showModal, setShowModal] = useState(false)
  const [deleting, setDeleting] = useState(null)

  const handleLogout = async () => {
    await signOut()
    toast.success('Logged out. See you next time! 👋')
  }

  const handleAdd = async (form, file) => {
    await addSubmission(form, file)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this submission?')) return
    setDeleting(id)
    try {
      await deleteSubmission(id)
      toast.success('Submission deleted')
    } catch (err) {
      toast.error(err.message || 'Failed to delete')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        user={user}
        onLogout={handleLogout}
        onAddNew={() => setShowModal(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-textPrimary flex items-center gap-3">
              <Database className="w-6 h-6 text-accent" />
              My Progress
            </h1>
            <p className="text-textMuted text-sm mt-1">
              Track your DSA journey — patterns, code, and breakthroughs.
            </p>
          </div>
          <button
            onClick={refetch}
            disabled={loading}
            className="flex items-center gap-2 text-xs text-textMuted hover:text-textSecondary bg-surface border border-border hover:border-slate-600 rounded-xl px-3 py-2 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* Error banner */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
            ⚠️ {error} —{' '}
            <button onClick={refetch} className="underline hover:no-underline">
              Try again
            </button>
          </div>
        )}

        {/* Progress summary (always shown, even with 0) */}
        <ProgressSummary stats={stats} submissions={submissions} />

        {/* Submissions section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-textSecondary">
              Solved Questions
              {!loading && (
                <span className="ml-2 text-xs text-textMuted bg-surface border border-border rounded-full px-2 py-0.5">
                  {submissions.length}
                </span>
              )}
            </h2>
          </div>

          {loading ? (
            <div className="bg-surface border border-border rounded-2xl py-16 flex items-center justify-center">
              <LoadingSpinner size="lg" text="Loading your submissions…" />
            </div>
          ) : submissions.length === 0 ? (
            <div className="bg-surface border border-border rounded-2xl">
              <EmptyState onAddNew={() => setShowModal(true)} />
            </div>
          ) : (
            <SubmissionsTable
              submissions={submissions}
              loading={false}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>

      {/* Add Modal */}
      {showModal && (
        <AddSubmissionModal
          onClose={() => setShowModal(false)}
          onAdd={handleAdd}
        />
      )}
    </div>
  )
}
