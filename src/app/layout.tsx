import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import { AuthContextProvider } from '@/context/AuthContext'
import { NavigationWrapper } from '@/components/common/NavigationWrapper'

const manrope = Manrope({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Impenza',
  description: 'Expense tracker application',
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${manrope.className} flex justify-center min-h-screen bg-slate-950`} suppressHydrationWarning={true}>
        <AuthContextProvider>
          <main className="w-full max-w-[480px] min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-x-hidden shadow-2xl">
            {children}
            <NavigationWrapper />
          </main>
        </AuthContextProvider>
      </body>
    </html>
  )
}
