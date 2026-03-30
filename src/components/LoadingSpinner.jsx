export default function LoadingSpinner({ size = 'md', text = '', fullPage = false }) {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
    xl: 'w-16 h-16 border-4',
  }

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizes[size]} border-border border-t-accent rounded-full animate-spin`} />
      {text && <p className="text-sm text-textMuted">{text}</p>}
    </div>
  )

  if (fullPage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        {spinner}
      </div>
    )
  }

  return spinner
}
