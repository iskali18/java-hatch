interface RatioGraphicProps {
  drink: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function RatioGraphic({ drink, alt, size = 'md', className = '' }: RatioGraphicProps) {
  const sizeClasses = {
    sm: 'w-16 h-24',
    md: 'w-32 h-48',
    lg: 'w-48 h-64',
  }
  
  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img 
        src={`/images/ratios/${drink}.svg`}
        alt={alt || `${drink} ratio graphic`}
        className="w-full h-full object-contain"
      />
    </div>
  )
}
