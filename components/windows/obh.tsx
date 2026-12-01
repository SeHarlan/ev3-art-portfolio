import clsx from "clsx"
import { FC } from "react"
import { OBH_WORKS as works } from "../../data/pieces"
import { WINDOWS } from "../../data/windows"
import { aboutOf } from "../../data/works"
import Lines from "../Lines"

export { works }

export { OBH_PURCHASE_URL as PURCHASE_URL } from "../../data/windows"

interface AboutProps {
  visible: boolean;
  onBack: () => void;
}

export const About: FC<AboutProps> = ({ visible, onBack }) => (
  // Fills the window's content box, inside its inset bevel, as the selector does.
  <div
    className={clsx(
      "p-4 absolute top-0 left-0 h-full w-full overflow-auto bg-windowsPaper",
      visible ? "block" : "hidden"
    )}
  >
    <Lines lines={aboutOf(WINDOWS.OBH)} />
    <br />
    <button
      className="classic-button px-2"
      onClick={onBack}
    >
      <span>Go back</span>
    </button>
  </div>
)
