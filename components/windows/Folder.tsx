import { useWindowsContext } from "@/context/WindowsProvider"
import { Group, selectorWorks, windowFromId } from "@/data/groups"
import { workPathOf } from "@/data/works"
import Window from "../Window"
import WorkSelector from "../WorkSelector"
import { FC } from "react"

const initSize = { w: 520, h: 360 }
/** Px each folder steps right and down from the one before it, so open folders cascade. */
const STAGGER = 32

/** Where the folder at `index` in its group list opens: a fixed slot per folder, so no two
 *  folders open on top of each other, whatever order they're opened in. */
export const folderPosition = (index: number) => ({ x: 120 + index * STAGGER, y: 60 + index * STAGGER })

/** An Explorer folder window, keyed and titled by the group's name, listing its works;
 *  opening one leaves the folder open. */
const FolderWindow: FC<{ group: Group, index?: number }> = ({ group, index = 0 }) => {
  const { handleOpen } = useWindowsContext()

  return (
    <Window windowKey={group.name} initSize={initSize} initPosition={folderPosition(index)} inset={false}>
      <WorkSelector works={selectorWorks(group.keys)} onOpen={id => handleOpen(windowFromId(id))} hrefFor={id => workPathOf(windowFromId(id))} />
    </Window>
  )
}

export default FolderWindow
