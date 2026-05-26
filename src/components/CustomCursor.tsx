import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Check if device supports hover (mouse pointing device)
    const mediaQuery = window.matchMedia("(any-hover: hover)");
    setIsMobile(!mediaQuery.matches);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.closest("button") ||
          target.closest("a") ||
          target.closest(".interactive-hover") ||
          target.closest("[role='button']"))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    if (mediaQuery.matches) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseover", handleMouseOver);
      window.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer Cursor ring with inertia / easing */}
      <div
        ref={cursorRef}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.8 : isClicking ? 0.8 : 1})`,
          backgroundColor: isHovered ? "rgba(197, 168, 128, 0.15)" : "transparent",
          borderColor: isHovered ? "#DFCAAB" : "#C5A880",
          boxShadow: isHovered ? "0 0 15px rgba(197, 168, 128, 0.4)" : "none",
        }}
        className="custom-cursor"
        id="luxury-outer-cursor"
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 1.5 : 1})`,
        }}
        className="custom-cursor-dot"
        id="luxury-inner-cursor"
      />
    </>
  );
}
