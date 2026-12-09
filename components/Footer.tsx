import { useWindowsContext } from "../context/WindowsProvider";
import { iconFor, iconKindClass } from "../data/groups";
import DitheredIcon from "./DitheredIcon";
import clsx from "clsx";
import Image from "next/image";
import { FC, useEffect, useState } from "react";
import Button from "./Button";
import StartMenu from "./StartMenu";
import useWindowSize from "@/hooks/useWindowSize";
import Links from "./Links";


const Footer: FC = () => {
  const [time, setTime] = useState<Date>()
  const { orderState, minimizedState, openState, activeWindow } = useWindowsContext()
  const [orderList, setOrderList] = orderState
  const [, setMinimizedMap] = minimizedState
  const [openMap, setOpenMap] = openState

  const { isMdScreen } = useWindowSize()


  useEffect(() => {
    setTime(new Date())
    const id = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const sorted = [...orderList].filter(key => {
    return openMap[key] 
  }).sort()
  return (
    <div className="p95-chrome flex justify-between w-full bg-windowsGray text-windowsText p-1 classic-border z-10">
      <div className={clsx("flex gap-1 relative")}>
        <StartMenu />
        <div className="classic-divider classic-bump h-full mr-2" />

        {!isMdScreen
          ? sorted.map(windowKey => {
          const orderIndex = orderList.findIndex(item => item === windowKey);
          const active = windowKey === activeWindow;
          const icon = iconFor(windowKey);

          const handleClick = () => {
            const newOrder = [...orderList]

            if (active) {
              // Keeps its place in the order, so the live wallpaper keeps showing it.
              setMinimizedMap(prev => ({
                ...prev,
                [windowKey]: true
              }))
              return
            } else {
              setMinimizedMap(prev => ({
                ...prev,
                [windowKey]: false
              }))
              newOrder.splice(orderIndex, 1)
              newOrder.push(windowKey)
            }
            setOrderList(newOrder)
          }
          return (
            <Button
              key={windowKey}
              className={clsx("px-2 w-36 py-1 text-start flex items-center gap-2", { active })}
              onClick={handleClick}
              title={windowKey}
            >
              <DitheredIcon src={icon} box={20} className="w-5 h-5 shrink-0">
                <Image src={icon} width={20} height={20} alt="" className={clsx("w-5 h-5 shrink-0 object-contain", iconKindClass(icon))} />
              </DitheredIcon>
              <span className="truncate min-w-0 py-0.5">{windowKey}</span>
            </Button>
          )
          })
          : null
      }
      </div>

      <div className="relative flex">
        <div className="classic-divider h-full w-[1px] mr-1" />
        <div className="!px-4 classic-inset flex items-center justify-end gap-1">
          <Links className="flex gap-2 items-center"/>
          <p className="ml-2">
            {time?.toLocaleString(undefined, { "hour": "numeric", minute: "2-digit" }) || "0:00 PM"}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Footer