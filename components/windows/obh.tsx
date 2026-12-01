import { FC } from "react"
import AboutPanel from "../AboutPanel"
import { OBH_WORKS as works } from "../../data/pieces"
import { WINDOWS } from "../../data/windows"

export { works }

export { OBH_PURCHASE_URL as PURCHASE_URL } from "../../data/windows"

interface AboutProps {
  visible: boolean;
  onBack: () => void;
}

export const About: FC<AboutProps> = ({ visible, onBack }) => (
  // Fills the window's content box, inside its inset bevel, as the selector does.
  <AboutPanel
    windowKey={WINDOWS.OBH}
    open={visible}
    className="bg-windowsPaper"
  >
    <br />
    <button
      className="classic-button px-2"
      onClick={onBack}
    >
      <span>Go back</span>
    </button>
  </AboutPanel>
)
