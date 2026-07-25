import React from "react";

interface ZelligeStarProps {
  className?: string;
  size?: number;
  color?: string;
  variant?: "solid" | "outline" | "ornament";
}

export const ZelligeStar: React.FC<ZelligeStarProps> = ({
  className = "w-6 h-6 text-terracotta",
  size = 24,
  variant = "solid",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 transition-transform duration-300 ${className}`}
      aria-hidden="true"
    >
      {/* Outer 8-pointed star path (Two overlapping squares rotated 45 degrees with interwoven geometry) */}
      <g stroke="currentColor" strokeWidth={variant === "outline" ? "4" : "2"}>
        {/* Main 8-pointed star */}
        <polygon
          points="50,5 62,38 95,50 62,62 50,95 38,62 5,50 38,38"
          fill={variant === "solid" ? "currentColor" : "none"}
        />
        {/* Secondary rotated 8-point accents for geometric depth */}
        <polygon
          points="82,18 72,40 82,82 40,72 18,82 28,60 18,18 60,28"
          fill="none"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        {/* Center octagonal core */}
        <polygon
          points="50,32 63,37 68,50 63,63 50,68 37,63 32,50 37,37"
          fill={variant === "solid" ? "#FBF9F5" : "currentColor"}
          fillOpacity={variant === "solid" ? "0.9" : "0.2"}
        />
        {/* Center dot */}
        <circle cx="50" cy="50" r="4" fill="currentColor" />
      </g>
    </svg>
  );
};
