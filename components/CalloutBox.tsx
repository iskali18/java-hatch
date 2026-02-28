interface CalloutBoxProps {
  title: string
  children: React.ReactNode
  variant?: 'info' | 'tip' | 'note'
}

export default function CalloutBox({ title, children, variant = 'tip' }: CalloutBoxProps) {
  const variantStyles = {
    info: 'bg-blue-50 border-blue-200 text-blue-900',
    tip: 'bg-seeker-light border-seeker text-seeker-dark',
    note: 'bg-stone-100 border-stone-300 text-stone-800',
  }
  
  return (
    <div className={`rounded-xl p-6 border-2 ${variantStyles[variant]}`}>
      <h4 className="font-semibold mb-2 flex items-center gap-2">
        {variant === 'tip' && <span>💡</span>}
        {variant === 'info' && <span>ℹ️</span>}
        {variant === 'note' && <span>📝</span>}
        {title}
      </h4>
      <div className="text-sm">
        {children}
      </div>
    </div>
  )
}
