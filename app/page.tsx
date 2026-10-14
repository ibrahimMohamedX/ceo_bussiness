import { permanentRedirect } from 'next/navigation'

// Root → default locale. permanentRedirect emits HTTP 308 (the
// method-preserving permanent redirect; search engines treat it like 301).
export default function RootPage() {
  permanentRedirect('/en')
}
