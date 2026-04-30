import {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

/** Figma artboard — pages are laid out in this coordinate space */
export const DESIGN_WIDTH = 1728;
export const DESIGN_HEIGHT = 1117;

type DesignCanvasProps = {
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "children">;

/**
 * Scales the fixed-width layout down on narrow viewports (mobile / tablet)
 * so the design stays proportional without horizontal clipping.
 */
export function DesignCanvas({ children, className = "", style, ...rest }: DesignCanvasProps) {
  const [scale, setScale] = useState(1);
  const measureRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const update = () => {
      const el = measureRef.current;
      const w = el?.clientWidth ?? window.innerWidth;
      setScale(Math.min(1, w / DESIGN_WIDTH));
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (measureRef.current && ro) ro.observe(measureRef.current);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      ro?.disconnect();
    };
  }, []);

  const scaledW = DESIGN_WIDTH * scale;
  const scaledH = DESIGN_HEIGHT * scale;

  return (
    <div
      ref={measureRef}
      className={`min-h-dvh w-full overflow-x-hidden overflow-y-auto flex justify-center items-start bg-[#f9f3e7] pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] ${className}`.trim()}
      style={{ ...style }}
      {...rest}
    >
      <div
        className="relative shrink-0"
        style={{
          width: scaledW,
          height: scaledH,
          maxWidth: "100%",
        }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left will-change-transform"
          style={{
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          <div className="relative h-full w-full">{children}</div>
        </div>
      </div>
    </div>
  );
}
