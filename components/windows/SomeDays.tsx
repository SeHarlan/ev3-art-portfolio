import { WINDOWS } from "@/context/WindowsProvider"
import { SOMEDAYS } from "@/data/zeums"
import { FC } from "react"
import MediaWindow from "../MediaWindow"

const SomeDaysWindow: FC = () => <MediaWindow windowKey={WINDOWS.SOMEDAYS} data={SOMEDAYS} />

export default SomeDaysWindow
