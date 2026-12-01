import Link from 'next/link'
import { desktopLayout } from '@/components/Desktop'
import { HomeHead } from '@/components/WorkHead'
import { WORKS, workPath } from '@/data/works'

export default function Home() {
  return (
    <>
      <HomeHead />
      {/* A works index for screen readers and agents (SCOTT-997): people reach the same works through
          the folders. Out of the Tab order, so keyboard focus never lands on something invisible. */}
      <nav aria-label="All works" className="sr-only top-0 left-0">
        <ul>
          {WORKS.map(work => (
            <li key={work.slug}>
              <Link href={workPath(work)} prefetch={false} tabIndex={-1}>{work.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

Home.getLayout = desktopLayout
