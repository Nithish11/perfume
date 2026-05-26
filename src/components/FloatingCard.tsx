import { useRef, useState, ReactNode, MouseEvent } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "motion/react";

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string; // Tailwind glow class e.g., "rgba(197, 168, 128, 0.2)"
  id?: string;
}

export default function FloatingCard({
  children,
  className = "",
  glowColor = "rgba(197, 168, 128, 0.2)",
  id
}: FloatingCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Motion values for tilt angles
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Damping / Spring values for silky smooth transition
  const springConfig = { damping: 25, stiffness: 120, mass: 0.6 };
  const rotateXSpring = useSpring(x, springConfig);
  const rotateYSpring = useSpring(y, springConfig);

  // Transform motion values to rotation degrees
  const rotateX = useTransform(rotateXSpring, [-1, 1], [15, -15]);
  const rotateY = useTransform(rotateYSpring, [-1, 1], [-15, 15]);

  // Brightness tracker for the spotlight reflection
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useSpring(0, { damping: 20, stiffness: 200 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate relative mouse coordinates (-1 to 1)
    const relativeX = (e.clientX - rect.left) / width * 2 - 1;
    const relativeY = (e.clientY - rect.top) / height * 2 - 1;

    x.set(relativeY); // Rotate X belongs to Y offset
    y.set(relativeX); // Rotate Y belongs to X offset

    // Set percentage coordinates for the reflection spotlight (0-100)
    const px = ((e.clientX - rect.left) / width) * 100;
    const py = ((e.clientY - rect.top) / height) * 100;
    spotX.set(px);
    spotY.set(py);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    spotOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative rounded-2xl glass-panel group transition-colors duration-500 hover:border-white/10 ${className}`}
      id={id}
    >
      {/* Premium Spotlit Reflective Overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-30 transition-opacity mix-blend-overlay"
        style={{
          opacity: spotOpacity,
          background: useTransform(
            [spotX, spotY],
            ([sx, sy]) => `radial-gradient(circle 120px at ${sx}% ${sy}%, rgba(255, 255, 255, 0.08) 0%, transparent 100%)`
          ),
        }}
      />

      {/* Floating background neon-like glow */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-0 filter blur-3xl opacity-0 group-hover:opacity-45 transition-all duration-700 border-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowColor} 0%, transparent 80%)`,
        }}
      />

      {/* Inner card content wrapper. We push this into the Z-axis slightly */}
      <div 
        style={{ transform: "translateZ(30px)" }} 
        className="relative z-10 w-full h-full flex flex-col justify-between"
      >
        {children}
      </div>
    </motion.div>
  );
}
