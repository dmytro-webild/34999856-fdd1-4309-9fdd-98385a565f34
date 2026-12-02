import React, { useState, useRef } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number; // max tilt angle in degrees
  scale?: number; // scale factor on hover
  glowColor?: "blue" | "green" | "amber" | "white";
  depth?: number; // Z-axis lift in px
  onClick?: () => void;
}

export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 12,
  scale = 1.02,
  glowColor = "green",
  depth = 15,
  onClick,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Calculate normalized coords (-1 to +1)
    const normX = (mouseX / width - 0.5) * 2;
    const normY = (mouseY / height - 0.5) * 2;

    // Rotate X is inverted relative to mouse Y movement
    const rX = -normY * maxTilt;
    const rY = normX * maxTilt;

    setRotateX(rX);
    setRotateY(rY);

    // Glare position in %
    setGlarePos({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
      opacity: 0.25,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowColorMap = {
    green: "rgba(16, 185, 129, 0.25)",
    blue: "rgba(79, 125, 255, 0.25)",
    amber: "rgba(245, 176, 60, 0.25)",
    white: "rgba(255, 255, 255, 0.15)",
  };

  const borderColorMap = {
    green: "hover:border-[#10b981]/40",
    blue: "hover:border-[#4f7dff]/40",
    amber: "hover:border-[#f5b03c]/40",
    white: "hover:border-white/30",
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform cursor-pointer group ${borderColorMap[glowColor]} ${className}`}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
        transform: isHovered
          ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale}) translateZ(${depth}px)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)",
      }}
    >
      {/* Dynamic Specular Glare / Sheen Overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30 overflow-hidden"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, ${glowColorMap[glowColor]} 0%, transparent 70%)`,
        }}
      />

      {/* Content wrapper with transform depth */}
      <div
        style={{
          transform: isHovered ? `translateZ(${depth / 2}px)` : "translateZ(0px)",
          transition: "transform 200ms ease-out",
        }}
        className="h-full w-full"
      >
        {children}
      </div>
    </div>
  );
}
