import { desktopLayout } from '@/components/Desktop'
import { HomeHead } from '@/components/WorkHead'

export default function Home() {
  return <HomeHead />
}

Home.getLayout = desktopLayout
