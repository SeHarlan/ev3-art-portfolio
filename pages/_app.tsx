import ThemeProvider from '@/context/ThemeProvider'
import WindowsProvider from '@/context/WindowsProvider'
import useVHOverride from '@/hooks/useVHOverride'
import { workBySlug } from '@/data/works'
import '@/styles/globals.css'
import '@/styles/Maurer.css'
import '@/styles/Noise.css'
import '@/styles/Duet.css'
import '@/styles/drifting.css'
import '@/styles/RMX.css'
import '@/styles/ITB.css'
// import '@/styles/RMX-degen-dollar.css'
// import '@/styles/RMX-seeing-beyond.css'
import type { AppProps } from 'next/app'
import type { NextPage } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { Analytics } from "@vercel/analytics/react"

/** A page that renders inside a shared layout (Next's per-page layout pattern). */
type PageWithLayout = NextPage & { getLayout?: (page: ReactElement) => ReactNode }

export default function App({ Component, pageProps }: AppProps & { Component: PageWithLayout }) {
  useVHOverride()
  const getLayout = Component.getLayout ?? (page => page)
  return (
    <ThemeProvider>
      {/* A work page's props carry its slug: its window opens alone. */}
      <WindowsProvider initialWindow={pageProps.slug ? workBySlug(pageProps.slug)?.windowKey : undefined}>
        {getLayout(<Component {...pageProps} />)}
        <Analytics />
      </WindowsProvider>
    </ThemeProvider>
  )
}
