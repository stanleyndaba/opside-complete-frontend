import { MousePointer2 } from "lucide-react";

type YouCursorProps = {
  className?: string;
  size?: "small" | "medium" | "large";
  strokeWidth?: number;
  fill?: string;
  stroke?: string;
};

const cursorSizes = {
  small: {
    wrapper: "h-9 w-11",
    pointer: "h-4 w-4",
    badge: "left-[11px] top-[17px] px-1.5 py-[2px] text-[8px]",
  },
  medium: {
    wrapper: "h-14 w-16",
    pointer: "h-7 w-7",
    badge: "left-[18px] top-[28px] px-3 py-1 text-[11px]",
  },
  large: {
    wrapper: "h-16 w-20",
    pointer: "h-9 w-9",
    badge: "left-[24px] top-[36px] px-3 py-1 text-[12px]",
  },
} as const;

export function YouCursor({ className = "", size }: YouCursorProps) {
  const inferredSize = size ?? (/\bh-4\b/.test(className) ? "small" : /\bh-8\b|\bh-10\b/.test(className) ? "large" : "medium");
  const dimensions = cursorSizes[inferredSize];

  return (
    <span className={`pointer-events-none relative block shrink-0 ${dimensions.wrapper}`} aria-hidden="true">
      <MousePointer2 className={`absolute left-0 top-0 ${dimensions.pointer} fill-[#18191A] stroke-white drop-shadow-[0_2px_3px_rgba(15,34,39,0.35)]`} strokeWidth={1.4} />
      <span className={`absolute z-10 rounded-full border border-white bg-[#18191A] font-google-sans font-semibold leading-none text-white shadow-[0_2px_4px_rgba(0,0,0,0.24)] ${dimensions.badge}`}>
        You
      </span>
    </span>
  );
}
