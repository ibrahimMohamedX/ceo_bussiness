import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Archai Console — Sign in',
  description: 'Archai Solutions admin console.',
  robots: { index: false, follow: false },
}

export default function AdminLoginLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
