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
    wrapper: "h-12 w-[58px]",
    pointer: "h-5 w-5",
    badge: "left-[14px] top-[20px] px-2 py-[3px] text-[10px]",
  },
  medium: {
    wrapper: "h-[72px] w-[92px]",
    pointer: "h-10 w-10",
    badge: "left-[26px] top-[40px] px-3.5 py-1.5 text-[14px]",
  },
  large: {
    wrapper: "h-[88px] w-[112px]",
    pointer: "h-[52px] w-[52px]",
    badge: "left-[34px] top-[52px] px-4 py-2 text-[16px]",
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
