import { Link } from "react-router";

export type DesignHeaderNavSecond = { to: string; label: string };

type DesignHeaderNavProps = {
  /** Right-side link (e.g. about / work); omitted on home. */
  second?: DesignHeaderNavSecond;
  /** Optional accessible name for the second link (e.g. “Back to work gallery”). */
  secondAriaLabel?: string;
  /** When true, home link announces as current page. */
  homeAriaCurrent?: boolean;
};

/**
 * Top nav in design coordinates (1728×1117): "paige boone" and optional second link
 * share one row with flex `items-baseline` so mixed 24pt / 16pt align on the same baseline.
 */
export function DesignHeaderNav({ second, secondAriaLabel, homeAriaCurrent }: DesignHeaderNavProps) {
  return (
    <div className="pointer-events-none absolute left-0 top-[36px] z-50 flex w-[1728px] items-baseline">
      <div className="pointer-events-auto ml-[calc(144px-150px)] w-[300px] text-center">
        <Link
          to="/"
          aria-current={homeAriaCurrent ? "page" : undefined}
          className="inline-block cursor-pointer font-['Cedarville_Cursive',cursive] text-[24pt] leading-none text-[#113967] not-italic no-underline hover:opacity-90"
        >
          paige boone
        </Link>
      </div>
      {second ? (
        <div className="pointer-events-auto ml-auto mr-[8px] w-[300px] text-center">
          <Link
            to={second.to}
            aria-label={secondAriaLabel}
            className="inline-block cursor-pointer font-['Cedarville_Cursive',cursive] text-[24pt] leading-none text-[#113967] not-italic no-underline hover:opacity-90"
          >
            {second.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
