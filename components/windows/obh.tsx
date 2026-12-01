import clsx from "clsx"
import { FC } from "react"
import { OBH_WORKS as works } from "../../data/pieces"

export { works }

// The Manifold page of the collection (contract 0x4759A45c80eB04571902df74200F0D8d6c83F070).
export const PURCHASE_URL = "https://manifold.xyz/@ev3/contract/124346608"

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
    <p className="font-bold">on being human</p>
    <br />
    <p>A series of personal photographs glitched to enshrine the emotions and moments they hold.</p>
    <br />
    {works.map(w => (
      <p key={w.id}>{w.title}</p>
    ))}
    <br />
    <button
      className="classic-button px-2"
      onClick={onBack}
    >
      <span>Go back</span>
    </button>
  </div>
)
