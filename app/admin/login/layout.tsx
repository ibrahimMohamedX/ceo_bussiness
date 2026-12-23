import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Archai Console — Sign in',
  description: 'Archai Solutions admin console.',
  robots: { index: false, follow: false },
}

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
