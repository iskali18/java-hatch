interface LevelBadgeProps {
  level: 'seeker' | 'navigator' | 'adventurer'
  size?: 'sm' | 'md' | 'lg'
}

export default function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  }
  
  const levelConfig = {
    seeker: {
      label: 'Seeker',
      bg: 'bg-seeker-light',
      text: 'text-seeker-dark',
      border: 'border-seeker',
    },
    navigator: {
      label: 'Navigator',
      bg: 'bg-navigator-light',
      text: 'text-navigator-dark',
      border: 'border-navigator',
    },
    adventurer: {
      label: 'Adventurer',
      bg: 'bg-adventurer-light',
      text: 'text-adventurer-dark',
      border: 'border-adventurer',
    },
  }
  
  const config = levelConfig[level]
  
  return (
    <span 
      className={`
        inline-flex items-center font-semibold rounded-full border
        ${sizeClasses[size]}
        ${config.bg} ${config.text} ${config.border}
      `}
    >
      {config.label}
    </span>
  )
}
