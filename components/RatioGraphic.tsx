import Image from 'next/image'

interface RatioGraphicProps {
  drink: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function RatioGraphic({ drink, alt, size = 'md', className = '' }: RatioGraphicProps) {
  const sizeDims = {
    sm: { cls: 'w-16 h-24', w: 64,  h: 96  },
    md: { cls: 'w-32 h-48', w: 128, h: 192 },
    lg: { cls: 'w-48 h-64', w: 192, h: 256 },
  }

  const { cls, w, h } = sizeDims[size]

  return (
    <div className={`${cls} ${className}`}>
      <Image
        src={`/images/ratios/${drink}-ratio-diagram.svg`}
        alt={alt || `${drink} ratio graphic`}
        width={w}
        height={h}
        className="w-full h-full object-contain"
      />
    </div>
  )
}
