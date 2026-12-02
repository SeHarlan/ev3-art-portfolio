import Image from "next/image";
import { useWindowsContext } from "../context/WindowsProvider";
import { desktopKeys, iconFor, iconKindClass } from "../data/groups";
import clsx from "clsx";
import { FC } from "react";

const Icons: FC = () => {
  const { handleOpen, groupBy, ready } = useWindowsContext()

  const windowKeys = desktopKeys(groupBy)

  return (
    // Invisible until the saved grouping is read, so the wrong grouping never shows,
    // while the icons still load from the server HTML and hold their space.
    <div className={clsx("flex z-[2] flex-col flex-wrap content-start h-[90svh] gap-5 relative top-10 left-10 items-center w-fit", !ready && "invisible")}>
      {windowKeys.map((windowKey) => {
          const handleClick = () => handleOpen(windowKey);
          return (
            // A button so agents and keyboards find it; it opens on double-click, tap or Enter, never on a single click.
            <button
              type="button"
              key={windowKey}
              className="p95-chrome custom-cursor text-white flex flex-col items-center w-24 text-center break-words outline-none focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-white"
              onDoubleClick={handleClick}
              onTouchEnd={handleClick}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleClick(); } }}
            >
              <Image
                width={56}
                height={56}
                src={iconFor(windowKey)}
                alt=""
                className={clsx("w-14 h-14 object-contain mb-1 flex-shrink-0", iconKindClass(iconFor(windowKey)))}
              />
              <span className="ev3-desktop-label">{windowKey}</span>
            </button>
          );
        })}
    </div>
  );
}

export default Icons
