import { useLayoutEffect, useRef, useState } from "react";

export function ScaledDemoStage({
  children,
  designWidth = 900,
  designHeight = 520,
}: {
  children: React.ReactNode;
  designWidth?: number;
  designHeight?: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(designHeight);
  const [availableWidth, setAvailableWidth] = useState(designWidth);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const scene = sceneRef.current;
    if (!frame || !scene) return;

    const update = () => {
      const availableWidth = frame.getBoundingClientRect().width || frame.clientWidth || designWidth;
      const nextScale = Math.min(1, availableWidth / designWidth);
      const nextHeight = Math.max(1, Math.ceil(scene.scrollHeight * nextScale));
      setAvailableWidth((current) => (current === availableWidth ? current : availableWidth));
      setScale((current) => (current === nextScale ? current : nextScale));
      setHeight((current) => (Math.abs(current - nextHeight) < 0.5 ? current : nextHeight));
    };

    update();
    const scheduleUpdate = () => window.requestAnimationFrame(update);
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(frame);
    resizeObserver.observe(scene);
    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(scene, { childList: true, subtree: true, attributes: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [designWidth]);

  return (
    <div ref={frameRef} className="relative w-full min-w-0 overflow-hidden" style={{ height, width: "100%" }}>
      <div
        ref={sceneRef}
        className="demo-visual-isolation absolute left-0 top-0 w-[900px]"
        style={{
          width: designWidth,
          left: Math.max(0, (availableWidth - designWidth * scale) / 2),
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}
