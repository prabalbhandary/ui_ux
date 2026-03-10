"use client";
import { useRef } from "react";

interface ImageCardProps {
  src: string;
  alt: string;
  showDragBadge?: boolean;
  className?: string;
}

export default function ImageCard({
  src,
  alt,
  showDragBadge = false,
  className = "",
}: ImageCardProps) {
  const imgRef = useRef<HTMLImageElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (imgRef.current) {
      imgRef.current.style.transform = `scale(1.06) translate(${x * 10}px, ${y * 10}px)`;
    }
  };

  const handleMouseLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1) translate(0,0)";
    }
  };

  return (
    <div
      className={`relative rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing group shadow-md transition-all duration-300 hover:scale-105 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500"
        draggable={false}
      />
      {showDragBadge && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 flex items-center gap-2 shadow-md text-xs font-medium text-gray-800 whitespace-nowrap transition-transform duration-200 hover:scale-105">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="animate-drag-hint"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          Drag
        </div>
      )}
    </div>
  );
}