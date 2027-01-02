import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Discover Café Drinks from Around the World',
  description:
    'Discover new and rising café drinks from around the world — global traditions and emerging trends.',
  alternates: {
    canonical: '/discovery',
  },
  openGraph: {
    title: 'Discover Café Drinks from Around the World',
    description:
      'Discover new and rising café drinks from around the world — global traditions and emerging trends.',
    url: 'https://javahatch.com/discovery',
    type: 'website',
  },
}

export default function DiscoveryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
