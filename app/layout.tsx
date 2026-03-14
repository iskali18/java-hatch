import './globals.css'
import type { Metadata } from 'next'
import { Playfair_Display, Lora } from 'next/font/google'
import Script from 'next/script'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'JavaHatch - Decode the Café Menu',
    template: '%s | JavaHatch'
  },
  description: 'Learn about café drinks and order with confidence. Beginner-friendly guides to lattes, cappuccinos, and more.',
  keywords: ['coffee guide', 'café drinks', 'how to order coffee', 'latte vs cappuccino', 'coffee for beginners'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lora.variable}`}>
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-Y2XFD25LS3" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-Y2XFD25LS3');
        `}</Script>
      </body>
    </html>
  )
}
