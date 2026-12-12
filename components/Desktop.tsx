import { ReactElement, ReactNode } from 'react'
import { WINDOWS, useWindowsContext } from '@/context/WindowsProvider'
import Footer from './Footer'
import Icons from './Icons'
import HomeWindow from './windows/Home'
import MaurerWindow from '@/components/windows/Maurer'
import NoiseWindow from '@/components/windows/Noise'
import DuetWindow from '@/components/windows/DUET'
import SomeDaysWindow from '@/components/windows/SomeDays'
import R3MIX_Window from '@/components/windows/R3MIX'
import ITBWindow from '@/components/windows/InTheBeginning'
import STEV3_Window from '@/components/windows/STEV3'
import TechtonicWindow from '@/components/windows/Techtonic'
import OnBeingHumanWindow from '@/components/windows/OnBeingHuman'
import SettingsWindow from '@/components/windows/Settings'
import Sk3tchWindow from '@/components/windows/Sk3tch'
import MediaWindow from '@/components/MediaWindow'
import RememberWindow from '@/components/windows/Remember'
import { ZEUMS, ZeumsKey } from '@/data/zeums'
import { groupsFor } from '@/data/groups'
import FolderWindow from '@/components/windows/Folder'
import FindWindow from '@/components/windows/Find'
import IconFilters from '@/components/IconFilters'
import Wallpaper from '@/components/Wallpaper'
import IdleMelt from '@/components/IdleMelt'
import GlitchCursor from '@/components/GlitchCursor'

// remember.exe has its own window for its seeds; the other zeums entries share MediaWindow.
const MEDIA_WINDOWS = (Object.keys(ZEUMS) as ZeumsKey[]).filter(key => key !== 'REMEMBER')

/** The desktop every page shows: icons, open windows and the taskbar. The page renders inside it (its head). */
export default function Desktop({ children }: { children: ReactNode }) {
  const { openState, groupBy } = useWindowsContext()
  const [openMap] = openState
  return (
    <>
      {children}
      <main className='h-screen grid grid-rows-[1fr_auto]'>
        <IconFilters />
        {/* touch-none: a touch drag on the desktop or a title bar stays a mouse-glitches press instead of
            a pan that cancels it (SCOTT-1083); window content scrolls in its own scroller. */}
        <div id="window-container" className='relative bg-windowsBG touch-none' >
          <Wallpaper />
          <Icons />
          {openMap[WINDOWS.HOME] ? <HomeWindow /> : null}
          {openMap[WINDOWS.NOISE] ? <NoiseWindow /> : null }
          {openMap[WINDOWS.DUET] ? <DuetWindow/> : null}
          {openMap[WINDOWS.MAURER] ? <MaurerWindow /> : null}
          {openMap[WINDOWS.SOMEDAYS] ? <SomeDaysWindow /> : null}
          {openMap[WINDOWS.R3MIX] ? <R3MIX_Window /> : null}
          {openMap[WINDOWS.ITB] ? <ITBWindow /> : null}
          {openMap[WINDOWS.GP] ? <STEV3_Window /> : null}
          {openMap[WINDOWS.TECHTONIC] ? <TechtonicWindow /> : null}
          {openMap[WINDOWS.OBH] ? <OnBeingHumanWindow /> : null}
          {openMap[WINDOWS.SK3TCH] ? <Sk3tchWindow /> : null}
          {openMap[WINDOWS.REMEMBER] ? <RememberWindow /> : null}
          {MEDIA_WINDOWS.map(key => openMap[WINDOWS[key]]
            ? <MediaWindow key={key} windowKey={WINDOWS[key]} data={ZEUMS[key]} />
            : null)}
          {groupsFor(groupBy).map((group, index) => openMap[group.name]
            ? <FolderWindow key={group.name} group={group} index={index} />
            : null)}
          {openMap[WINDOWS.FIND] ? <FindWindow /> : null}
          {openMap[WINDOWS.SETTINGS] ? <SettingsWindow /> : null}
        </div>
        <Footer />
      </main>
      <IdleMelt />
      <GlitchCursor />
    </>
  )
}

/** Next's per-page layout: pages that set this share one mounted desktop across navigations. */
export const desktopLayout = (page: ReactElement) => <Desktop>{page}</Desktop>
