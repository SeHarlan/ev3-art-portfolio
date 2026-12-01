import type { GetStaticPaths, GetStaticProps } from 'next'
import { desktopLayout } from '@/components/Desktop'
import { WorkHead } from '@/components/WorkHead'
import { WORKS, workBySlug } from '@/data/works'

interface WorkPageProps {
  slug: string;
}

/** One work's URL: the desktop with only that work's window open (SCOTT-997). */
export default function WorkPage({ slug }: WorkPageProps) {
  return <WorkHead work={workBySlug(slug)!} />
}

WorkPage.getLayout = desktopLayout

export const getStaticPaths: GetStaticPaths = () => ({
  paths: WORKS.map(work => ({ params: { slug: work.slug } })),
  fallback: false,
})

// Only the slug: the page reads the rest from the catalog, so __NEXT_DATA__ stays small.
export const getStaticProps: GetStaticProps<WorkPageProps> = ({ params }) => ({
  props: { slug: params!.slug as string },
})
