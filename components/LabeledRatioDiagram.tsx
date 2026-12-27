import Image from 'next/image'

interface LabeledRatioDiagramProps {
  src: string
  alt: string
}

// Visual Standard ratio diagram. The labels are part of the artwork, so it is
// always shown whole and should be given at least 300px of width to stay readable.
export default function LabeledRatioDiagram({ src, alt }: LabeledRatioDiagramProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1024}
      height={1024}
      className="block w-full h-auto rounded-xl border border-stone-200"
    />
  )
}
