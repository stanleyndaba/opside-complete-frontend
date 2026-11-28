import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

const sceneRoutes = [
  "/demo-scene-one",
  "/demo-scene-two",
  "/demo-scene-three",
  "/demo-scene-four",
  "/demo-scene-five",
  "/demo-scene-six",
  "/demo-scene-seven",
  "/demo-scene-eight",
  "/demo-scene-nine",
  "/demo-scene-ten",
] as const;

export function SceneFlowControls({ current }: { current: number }) {
  const navigate = useNavigate();
  const isFirst = current === 1;
  const isLast = current === sceneRoutes.length;

  return (
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-[#E4E4E4] bg-[#FAFAFA] px-5 sm:px-7 lg:px-9">
      <button
        type="button"
        onClick={() => navigate(isFirst ? "/demo-flow" : sceneRoutes[current - 2])}
        disabled={isFirst}
        aria-label={isFirst ? "Previous scene unavailable" : `Go to scene ${current - 1} of 10`}
        className="inline-flex items-center gap-1 rounded-[5px] px-1.5 py-1 text-[10px] tracking-tight text-[#77797A] transition-colors hover:bg-white hover:text-[#343637] disabled:pointer-events-none disabled:opacity-35"
      >
        <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
        <span className="hidden sm:inline">Previous scene</span>
      </button>
      <div className="flex items-center gap-2 text-[11px] font-medium tracking-tight text-[#555758]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#0B74DE]" />
        <span>Scene {current}/10</span>
      </div>
      <button
        type="button"
        onClick={() => navigate(isLast ? sceneRoutes[0] : sceneRoutes[current])}
        aria-label={isLast ? "Restart the demo flow" : `Go to scene ${current + 1} of 10`}
        className="inline-flex items-center gap-1 rounded-[5px] px-1.5 py-1 text-[10px] tracking-tight text-[#315F89] transition-colors hover:bg-white hover:text-[#1F4F74]"
      >
        <span className="hidden sm:inline">{isLast ? "Restart flow" : "Next scene"}</span>
        {isLast ? <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} /> : <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.8} />}
      </button>
    </div>
  );
}
