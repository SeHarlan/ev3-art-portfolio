import clsx from "clsx";
import { FC, KeyboardEvent, MouseEvent, RefObject, useId, useRef, useState } from "react";
import Button from "./Button";
import { iconKindClass } from "../data/groups";
import DitheredIcon from "./DitheredIcon";

export interface Work {
  id: string;
  title: string;
  thumb: string;
  /** The work's width / height, for a window that refits to each work it opens. */
  ratio?: number;
}

interface WorkSelectorProps {
  works: Work[];
  /** The open work, which starts selected; else the first work. */
  selectedId?: string;
  onOpen: (id: string) => void;
  /** Each work's page: given, the works are a list of links (folders, Find) instead of a listbox
   *  (a work's pieces), so agents find them; a click still selects, double-click and Enter open. */
  hrefFor?: (id: string) => string | undefined;
}

const GRID = "ev3-icon-grid outline-none flex flex-wrap content-start gap-y-3 p-2";
const ITEM = "flex flex-col items-center gap-1";

/** A work's thumb and label, in the Large Icons layout. */
const Item: FC<{ work: Work; isSelected: boolean }> = ({ work, isSelected }) => (
  <>
    {/* Thumbs keep their work's aspect ratio, centered in the 96px
        icon area; the dither covers the image only. */}
    <div className="w-24 h-24 flex-none flex items-center justify-center">
      <div className="relative">
        <DitheredIcon src={work.thumb} box={96} fill={false} className="block">
          <img src={work.thumb} alt="" draggable={false} className={clsx("block max-w-[96px] max-h-[96px]", iconKindClass(work.thumb))} />
        </DitheredIcon>
        {isSelected && <div className="ev3-icon-dither absolute inset-0" />}
      </div>
    </div>
    <span
      className={clsx(
        "ev3-icon-label max-w-full px-0.5 py-px text-center break-words",
        isSelected && "bg-windowsSelect text-windowsSelectText"
      )}
    >
      {work.title}
    </span>
  </>
);

/** Explorer's "Large Icons" view of a collection, with an Open button. Fills its positioned parent. */
const WorkSelector: FC<WorkSelectorProps> = ({ works, selectedId, onOpen, hrefFor }) => {
  const [selected, setSelected] = useState(selectedId ?? works[0]?.id);
  const gridRef = useRef<HTMLElement>(null);
  const labelId = useId();
  const selectedTitle = works.find((w) => w.id === selected)?.title ?? "";

  // Items in the first row, read from the layout so Up/Down follow the wrap.
  const columnCount = () => {
    const items = Array.from(gridRef.current?.children ?? []) as HTMLElement[];
    const top = items[0]?.offsetTop;
    const n = items.filter((item) => item.offsetTop === top).length;
    return Math.max(n, 1);
  };

  const select = (index: number) => {
    const work = works[index];
    if (!work) return;
    setSelected(work.id);
    const item = gridRef.current?.children[index];
    item?.scrollIntoView({ block: "nearest" });
    // A list of links moves focus with the selection, as Tab does.
    item?.querySelector("a")?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const i = works.findIndex((w) => w.id === selected);
    const moves: Record<string, () => number> = {
      ArrowLeft: () => i - 1,
      ArrowRight: () => i + 1,
      ArrowUp: () => i - columnCount(),
      ArrowDown: () => i + columnCount(),
      Home: () => 0,
      End: () => works.length - 1,
    };
    if (e.key === "Enter") {
      e.preventDefault();
      if (selected) onOpen(selected);
    } else if (e.key in moves) {
      e.preventDefault();
      select(moves[e.key]());
    }
  };

  return (
    // Fills the window's content box; its window passes inset={false}, so the
    // grid draws its own inset and the bar sits below it on the window's gray.
    // The well fits the grid, so the bar sits under the last row, and shrinks
    // to scroll once items overflow, pinning the bar to the bottom.
    // data-work-selector: its thumbs aren't art to the idle melt (SCOTT-1083).
    <div className="p95-chrome absolute inset-0 flex flex-col bg-windowsGray" data-work-selector>
      <div className="classic-inset p95-field flex-initial min-h-0 flex">
        <div className="flex-1 min-w-0 overflow-auto">
          {hrefFor ? (
            <ul ref={gridRef as RefObject<HTMLUListElement>} aria-label="Works" onKeyDown={onKeyDown} className={GRID}>
              {works.map((work) => {
                const isSelected = work.id === selected;
                // A plain click selects, as before; a modified click opens the page in a new tab or window.
                const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  setSelected(work.id);
                  e.currentTarget.focus();
                };
                return (
                  <li key={work.id} id={`work-${work.id}`} data-selected={isSelected || undefined} className="ev3-icon w-[112px]">
                    <a
                      href={hrefFor(work.id)}
                      draggable={false}
                      onClick={onClick}
                      onDoubleClick={() => onOpen(work.id)}
                      onFocus={() => setSelected(work.id)}
                      className={clsx(ITEM, "custom-cursor outline-none [-webkit-tap-highlight-color:transparent]")}
                    >
                      <Item work={work} isSelected={isSelected} />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div
              ref={gridRef as RefObject<HTMLDivElement>}
              role="listbox"
              aria-label="Works"
              aria-activedescendant={selected ? `work-${selected}` : undefined}
              tabIndex={0}
              onKeyDown={onKeyDown}
              className={GRID}
            >
              {works.map((work) => {
                const isSelected = work.id === selected;
                return (
                  <div
                    key={work.id}
                    id={`work-${work.id}`}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelected(work.id)}
                    onDoubleClick={() => onOpen(work.id)}
                    className={clsx("ev3-icon w-[112px]", ITEM)}
                  >
                    <Item work={work} isSelected={isSelected} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Win95's Open dialog row: File name field with the selection, then Open. */}
      <div className="flex-none flex items-center gap-2 p-1.5">
        <span id={labelId} className="flex-none">File name:</span>
        <div
          aria-labelledby={labelId}
          className="classic-inset p95-field flex-1 min-w-0 h-[21px] px-1 leading-[17px] truncate"
        >
          {selectedTitle}
        </div>
        <Button
          className="[--p95-dots:4px] flex-none min-w-[75px] h-[23px] px-2"
          disabled={!selected}
          onClick={() => selected && onOpen(selected)}
        >
          <span>Open</span>
        </Button>
      </div>
    </div>
  );
};

export default WorkSelector;
