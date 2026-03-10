"use client";
import { useRef, useState } from "react";

export default function HeroDragSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [cursor, setCursor] = useState<"grab" | "grabbing">("grab");

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    setCursor("grabbing");
    startX.current = e.pageX - (containerRef.current?.offsetLeft ?? 0);
    scrollLeft.current = containerRef.current?.scrollLeft ?? 0;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    containerRef.current.scrollLeft =
      scrollLeft.current - (x - startX.current) * 1.2;
  };

  const stopDrag = () => {
    isDragging.current = false;
    setCursor("grab");
  };

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-md" style={{ height: "220px" }}>
      <div
        ref={containerRef}
        className="flex h-full overflow-x-hidden scrollbar-hide select-none transition-all duration-200"
        style={{ cursor, scrollBehavior: "auto" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
      >
        {/* Left image */}
        <div className="flex-shrink-0 h-full rounded-l-2xl overflow-hidden transition-transform duration-300 hover:scale-105" style={{ width: "calc(62% - 4px)" }}>
          <img
            src="/hero-left.png"
            alt="Workspace"
            className="w-full h-full object-cover object-center"
            draggable={false}
          />
        </div>

        {/* Gap */}
        <div className="flex-shrink-0 bg-white" style={{ width: "8px" }} />

        {/* Right image */}
        <div className="flex-shrink-0 h-full rounded-r-2xl overflow-hidden transition-transform duration-300 hover:scale-105" style={{ width: "38%" }}>
          <img
            src="/hero-right.png"
            alt="Office equipment"
            className="w-full h-full object-cover object-center"
            draggable={false}
          />
        </div>
      </div>

      {/* Drag badge */}
      <div
        className="absolute pointer-events-none"
        style={{ top: "50%", left: "62%", transform: "translate(-50%, -50%)" }}
      >
        <div
          className="rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            width: "68px",
            height: "68px",
            background: "rgba(249,232,232,0.90)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            fontSize: "13px",
            fontWeight: 500,
            color: "#666",
          }}
        >
          Drag
        </div>
      </div>
    </div>
  );
}